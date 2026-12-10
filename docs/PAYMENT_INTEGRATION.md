# Payment Integration (Razorpay)

_Plain-language purpose: how money moves, and the rules that stop us from recording a payment that
didn't happen or recording one twice._

## 1. Two separate money flows

| Flow                     | Who pays | Who receives                                   | Phase |
| ------------------------ | -------- | ---------------------------------------------- | ----- |
| **A. School fees**       | Parent   | The school's **own** Razorpay merchant account | 6     |
| **B. SaaS subscription** | School   | Our business Razorpay account                  | 8     |

They use different Razorpay accounts, different keys and different code paths. Never mix them.

## 2. Connecting a school's Razorpay account (open decision D-03)

Preferred: **Razorpay Partner / platform OAuth**, so the school authorises our app and we never hold
its secret key. Confirm eligibility with Razorpay before Phase 6.
Fallback: the school owner enters key id + secret; the secret is encrypted at rest (key outside the
database), shown once, rotatable, and only the owner role can change it.

## 3. Fee payment flow

1. Parent opens an outstanding invoice.
2. **Server** creates a Razorpay order for the invoice's remaining amount (amount calculated on the
   server, never sent from the browser). Store `payment_gateway_orders` row.
3. Browser opens Razorpay Checkout.
4. On success the browser sends `razorpay_payment_id`, `order_id`, `signature` → server verifies the
   signature. Status becomes _verifying_, not _paid_.
5. **Webhook** `payment.captured` (signature verified with the webhook secret) is the authority:
   record `payments`, allocate to invoice, issue receipt — in one database transaction.
6. Parent and accountant see the receipt.

## 4. Non-negotiable rules

- Never put secret keys in frontend code or `NEXT_PUBLIC_*` variables.
- Never mark an invoice paid because the user reached a success page.
- **Idempotency:** store each webhook event id with a unique constraint; a repeated delivery is a no-op.
- Amounts in paise (integers). Currency INR.
- Payments, receipts and refunds are never edited or deleted — use reversal/refund records.
- Daily **reconciliation job** compares Razorpay settlements/payments with our records and flags mismatches.
- Refunds are initiated by the accountant, approved by the owner, executed through the API, and
  confirmed by webhook.
- Test mode keys in development and staging; live keys only in production.

## 5. Tests that must pass before going live

Successful payment · failed payment · user closes checkout · webhook arrives before browser callback ·
duplicate webhook · webhook with bad signature (rejected) · partial payment · refund · reconciliation
mismatch report.

## 6. Costs

Razorpay standard domestic pricing is about 2% + GST per successful transaction (check current
pricing and offers at onboarding). Decide whether schools absorb this or pass a convenience fee to
parents (open decision D-04).
