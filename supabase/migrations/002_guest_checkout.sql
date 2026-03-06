-- Migration: Create RPC function for guest orders
-- This allows the server API route to securely create orders for guest users 
-- even without an active authenticated session context (since RLS restricts inserts).

-- Alter orders table to allow purely guest orders (no profile linked)
ALTER TABLE public.orders ALTER COLUMN customer_id DROP NOT NULL;

-- Create RPC function for guest orders
CREATE OR REPLACE FUNCTION create_guest_order(
  p_payment_method text,
  p_total_amount numeric,
  p_note text,
  p_items jsonb
) RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER -- Runs as the definer (postgres) to bypass RLS
AS $$
DECLARE
  v_order_id uuid;
  v_order_num text;
  v_item jsonb;
BEGIN
  -- Insert the order
  INSERT INTO orders (
    customer_id,
    payment_method,
    total_amount,
    note
  ) VALUES (
    NULL,
    p_payment_method,
    p_total_amount,
    p_note
  ) RETURNING id, order_number INTO v_order_id, v_order_num;

  -- Insert order items
  FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
  LOOP
    INSERT INTO order_items (
      order_id,
      product_id,
      quantity,
      unit_price,
      line_total,
      item_type
    ) VALUES (
      v_order_id,
      (v_item->>'product_id')::uuid,
      (v_item->>'quantity')::integer,
      (v_item->>'unit_price')::numeric,
      (v_item->>'line_total')::numeric,
      v_item->>'item_type'
    );
  END LOOP;

  RETURN v_order_num;
END;
$$;
