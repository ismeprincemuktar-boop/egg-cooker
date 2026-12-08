# Security Specification & Red-Team Checklist

## Data Invariants
1. **Order Identity & Bounds**: Every document in `/orders/{orderId}` must match `^[a-zA-Z0-9_\-]+$` (length 3..64), `data.id == orderId`, strict field allowlist (`hasAll` + `hasOnly`), and bounded string/number types.
2. **Public Create Only, Admin-Only Reads (PII Isolation)**: Customer orders contain PII (`name`, `phone`, `whatsapp`, `email`, `address`). Public checkout users may ONLY `create` a new order with `status == 'Pending'` and `createdAt == request.time` & `updatedAt == request.time`. Only verified admins (`request.auth.token.email_verified == true` and bootstrapped admin `ismeprincemuktar@gmail.com` or `/admins/{uid}`) may `get`, `list`, `update`, or `delete` orders.
3. **Immutable Fields on Update**: `id`, `createdAt`, and customer identity cannot be altered silently; status updates require `isAdmin()`, valid schema, `updatedAt == request.time`, and `affectedKeys().hasOnly(['status', 'updatedAt'])` (or admin edits to delivery fields).

## Dirty Dozen Adversarial Payloads (All Must Fail with PERMISSION_DENIED)
1. Unauthenticated `list` on `/orders` (PII scraping).
2. Unauthenticated `get` on `/orders/EGG-123456` (PII theft).
3. Signed-in non-admin user `list` or `get` on `/orders`.
4. Unverified admin email spoof (`email: 'ismeprincemuktar@gmail.com'`, `email_verified: false`).
5. Public `create` injecting shadow field `isAdmin: true` or `shadow: 1` (blocked by `hasOnly`).
6. Public `create` forging `status: 'Delivered'` instead of `'Pending'`.
7. Public `create` forging historical `createdAt` (`!= request.time`).
8. Public `create` with mismatched `data.id != orderId` or oversized 2MB `address` string (blocked by `.size() <= 400`).
9. Public `create` with invalid path variable `orderId` containing special characters.
10. Non-admin `update` trying to mark `/orders/EGG-123456` as `'Cancelled'`.
11. Signed-in non-admin trying to self-register in `/admins/{uid}`.
12. `delete` on `/orders/EGG-123456` by non-admin user.
