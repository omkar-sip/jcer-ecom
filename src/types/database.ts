export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    role: 'student' | 'faculty'
                    name: string
                    roll_no: string | null
                    department: string | null
                    year: string | null
                    phone: string | null
                    avatar: string | null
                    created_at: string
                }
                Insert: {
                    id: string
                    role: 'student' | 'faculty'
                    name: string
                    roll_no?: string | null
                    department?: string | null
                    year?: string | null
                    phone?: string | null
                    avatar?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    role?: 'student' | 'faculty'
                    name?: string
                    roll_no?: string | null
                    department?: string | null
                    year?: string | null
                    phone?: string | null
                    avatar?: string | null
                }
            }
            categories: {
                Row: {
                    id: string
                    label: string
                    icon: string
                    sort_order: number
                }
                Insert: {
                    id: string
                    label: string
                    icon?: string
                    sort_order?: number
                }
                Update: {
                    label?: string
                    icon?: string
                    sort_order?: number
                }
            }
            products: {
                Row: {
                    id: string
                    name: string
                    price: number
                    stock: number
                    icon: string
                    bg_color: string
                    category_id: string
                    description: string | null
                    active: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    price: number
                    stock?: number
                    icon?: string
                    bg_color?: string
                    category_id: string
                    description?: string | null
                    active?: boolean
                }
                Update: {
                    name?: string
                    price?: number
                    stock?: number
                    icon?: string
                    bg_color?: string
                    category_id?: string
                    description?: string | null
                    active?: boolean
                }
            }
            orders: {
                Row: {
                    id: string
                    order_number: string
                    customer_id: string
                    status: 'pending' | 'in_progress' | 'ready' | 'completed' | 'rejected'
                    payment_method: 'upi' | 'cash'
                    total_amount: number
                    note: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    order_number?: string
                    customer_id: string
                    status?: 'pending' | 'in_progress' | 'ready' | 'completed' | 'rejected'
                    payment_method?: 'upi' | 'cash'
                    total_amount: number
                    note?: string | null
                }
                Update: {
                    status?: 'pending' | 'in_progress' | 'ready' | 'completed' | 'rejected'
                    payment_method?: 'upi' | 'cash'
                    total_amount?: number
                    note?: string | null
                }
            }
            order_items: {
                Row: {
                    id: string
                    order_id: string
                    product_id: string | null
                    quantity: number
                    unit_price: number
                    line_total: number
                    item_type: 'product' | 'print'
                    print_config: Json | null
                }
                Insert: {
                    id?: string
                    order_id: string
                    product_id?: string | null
                    quantity?: number
                    unit_price: number
                    line_total: number
                    item_type: 'product' | 'print'
                    print_config?: Json | null
                }
                Update: {
                    quantity?: number
                    unit_price?: number
                    line_total?: number
                    print_config?: Json | null
                }
            }
            print_rates: {
                Row: {
                    id: string
                    label: string
                    rate_key: string
                    price_per_page: number
                    updated_at: string
                }
                Insert: {
                    id?: string
                    label: string
                    rate_key: string
                    price_per_page: number
                }
                Update: {
                    label?: string
                    price_per_page?: number
                }
            }
            extra_rates: {
                Row: {
                    id: string
                    label: string
                    rate_key: string
                    price: number
                    updated_at: string
                }
                Insert: {
                    id?: string
                    label: string
                    rate_key: string
                    price: number
                }
                Update: {
                    label?: string
                    price?: number
                }
            }
            admin_users: {
                Row: {
                    id: string
                    name: string
                    pin_hash: string
                    avatar: string | null
                    active: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    pin_hash: string
                    avatar?: string | null
                    active?: boolean
                }
                Update: {
                    name?: string
                    pin_hash?: string
                    avatar?: string | null
                    active?: boolean
                }
            }
        }
    }
}

// Convenience type aliases
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Product = Database['public']['Tables']['products']['Row']
export type Order = Database['public']['Tables']['orders']['Row']
export type OrderItem = Database['public']['Tables']['order_items']['Row']
export type Category = Database['public']['Tables']['categories']['Row']
export type PrintRate = Database['public']['Tables']['print_rates']['Row']
export type ExtraRate = Database['public']['Tables']['extra_rates']['Row']
