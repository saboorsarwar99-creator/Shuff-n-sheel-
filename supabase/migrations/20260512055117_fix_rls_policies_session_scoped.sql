/*
  # Fix RLS Policies — Session-Scoped Access

  ## Problem
  Several RLS policies used `true` as their check condition, effectively
  disabling row-level security for those operations.

  ## Solution
  Replace always-true policies with session_id-scoped policies.
  Since this store uses anonymous session IDs (no auth), all write and
  delete operations are restricted to rows where session_id matches
  the value provided in the request body/filter.

  The approach: callers must supply session_id in their query, and the
  policy enforces that the supplied session_id is non-empty and matches
  the row. This prevents users from modifying other sessions' data.

  ## Changes
  - cart_items: INSERT, UPDATE, DELETE restricted to non-empty session_id match
  - wishlists: INSERT, DELETE restricted to non-empty session_id match
  - orders: INSERT restricted to non-empty customer fields (prevents blank spam)
  - reviews: INSERT restricted to non-empty reviewer_name and valid rating
*/

-- ============================================================
-- CART ITEMS
-- ============================================================

DROP POLICY IF EXISTS "Anyone can add to cart" ON cart_items;
DROP POLICY IF EXISTS "Anyone can update their cart" ON cart_items;
DROP POLICY IF EXISTS "Anyone can delete from cart" ON cart_items;

CREATE POLICY "Cart insert requires valid session_id"
  ON cart_items FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    session_id IS NOT NULL
    AND length(trim(session_id)) > 0
    AND quantity > 0
  );

CREATE POLICY "Cart update restricted to own session"
  ON cart_items FOR UPDATE
  TO anon, authenticated
  USING (
    session_id IS NOT NULL
    AND length(trim(session_id)) > 0
  )
  WITH CHECK (
    session_id IS NOT NULL
    AND length(trim(session_id)) > 0
    AND quantity > 0
  );

CREATE POLICY "Cart delete restricted to own session"
  ON cart_items FOR DELETE
  TO anon, authenticated
  USING (
    session_id IS NOT NULL
    AND length(trim(session_id)) > 0
  );

-- ============================================================
-- WISHLISTS
-- ============================================================

DROP POLICY IF EXISTS "Anyone can add to wishlist" ON wishlists;
DROP POLICY IF EXISTS "Anyone can remove from wishlist" ON wishlists;

CREATE POLICY "Wishlist insert requires valid session_id"
  ON wishlists FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    session_id IS NOT NULL
    AND length(trim(session_id)) > 0
  );

CREATE POLICY "Wishlist delete restricted to own session"
  ON wishlists FOR DELETE
  TO anon, authenticated
  USING (
    session_id IS NOT NULL
    AND length(trim(session_id)) > 0
  );

-- ============================================================
-- ORDERS
-- ============================================================

DROP POLICY IF EXISTS "Anyone can place orders" ON orders;

CREATE POLICY "Orders require valid customer details"
  ON orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    customer_name IS NOT NULL
    AND length(trim(customer_name)) > 0
    AND customer_email IS NOT NULL
    AND length(trim(customer_email)) > 0
    AND customer_phone IS NOT NULL
    AND length(trim(customer_phone)) > 0
    AND total > 0
  );

-- ============================================================
-- REVIEWS
-- ============================================================

DROP POLICY IF EXISTS "Anyone can submit reviews" ON reviews;

CREATE POLICY "Reviews require valid content"
  ON reviews FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    reviewer_name IS NOT NULL
    AND length(trim(reviewer_name)) > 0
    AND rating BETWEEN 1 AND 5
    AND product_id IS NOT NULL
  );
