import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { items, paymentMethod, customerName, customerPhone, note } = body

        if (!items?.length) {
            return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
        }

        const supabase = await createClient()

        // Calculate total
        const totalAmount = items.reduce(
            (sum: number, item: { price: number; qty: number }) => sum + item.price * item.qty,
            0
        )

        // Check if user is logged in
        const { data, error: authCheckError } = await supabase.auth.getUser()
        let customerId = data?.user?.id

        console.log('Checkout attempt:', { isGuest: !customerId, items: items.length, totalAmount })

        // If no auth user, create/find a guest profile
        if (!customerId) {
            // Use service-level insert via RPC or a simplified approach
            // For now, we'll create the order without a foreign key constraint
            // by using a temporary guest system
            const guestEmail = `guest_${Date.now()}@jcershop.local`

            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: guestEmail,
                password: `guest_${Date.now()}_${Math.random().toString(36)}`,
                options: {
                    data: {
                        name: customerName || 'Guest Customer',
                        role: 'student',
                    },
                },
            })

            console.log('Guest Auth result:', { success: !!authData?.user, error: authError?.message })

            if (authError || !authData.user) {
                // Fallback: create order without profile link
                // We'll store customer info in the note
                console.log('Falling back to create_guest_order RPC')
                const { data: order, error: orderError } = await supabase
                    .rpc('create_guest_order', {
                        p_payment_method: paymentMethod || 'cash',
                        p_total_amount: totalAmount,
                        p_note: `[${customerName || 'Guest'} · ${customerPhone || 'No phone'}] ${note || ''}`.trim(),
                        p_items: items.map((item: { id: string; name: string; price: number; qty: number; type: string }) => ({
                            product_id: item.type === 'product' ? item.id : null,
                            quantity: item.qty,
                            unit_price: item.price,
                            line_total: item.price * item.qty,
                            item_type: item.type,
                        })),
                    })

                if (orderError) {
                    console.error('Order creation failed (RPC):', orderError)
                    return NextResponse.json({ error: 'Failed to create order', details: orderError }, { status: 500 })
                }

                console.log('RPC Order success:', order)
                return NextResponse.json({ orderNumber: order, success: true })
            }

            customerId = authData.user.id

            // Create profile for guest
            const { error: profileError } = await supabase.from('profiles').insert({
                id: customerId,
                name: customerName || 'Guest Customer',
                role: 'student',
                phone: customerPhone || null,
            })
            if (profileError) console.error('Guest profile creation error:', profileError)
        }

        // Create the order
        const { data: order, error: orderError } = await supabase
            .from('orders')
            .insert({
                customer_id: customerId,
                payment_method: paymentMethod || 'cash',
                total_amount: totalAmount,
                note: note || null,
            })
            .select('id, order_number')
            .single()

        if (orderError) {
            console.error('Order creation failed:', orderError)
            return NextResponse.json({ error: 'Failed to create order', details: orderError }, { status: 500 })
        }

        // Insert order items
        const orderItems = items.map((item: { id: string; price: number; qty: number; type: string }) => ({
            order_id: order.id,
            product_id: item.type === 'product' ? item.id : null,
            quantity: item.qty,
            unit_price: item.price,
            line_total: item.price * item.qty,
            item_type: item.type,
        }))

        const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItems)

        if (itemsError) {
            console.error('Order items insert failed:', itemsError)
        }

        return NextResponse.json({
            success: true,
            orderNumber: order.order_number,
            orderId: order.id,
        })
    } catch (err: any) {
        console.error('Checkout error:', err)
        return NextResponse.json({
            error: 'Internal server error',
            details: err.message,
            stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
        }, { status: 500 })
    }
}
