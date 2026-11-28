# Production Setup Checklist

This project is a marketplace prototype and storefront foundation. Complete the following before enabling public commerce.

## Environment
- Deploy the Next.js project on Vercel.
- Configure APP_URL.
- Store secrets in Vercel environment variables.
- Never commit .env.local.

## Authentication and roles
- Add a supported authentication provider.
- Store customer sessions securely.
- Protect /admin using server-side role authorization.
- Never rely on hidden UI controls as an authorization boundary.

## Database
- Connect MongoDB or another supported database.
- Persist products, customers, orders, entitlements and download events.
- Add indexes and backups.

## Payments
- Choose a provider that explicitly supports the merchant's legal entity, country and digital presentation-template category.
- Validate product IDs and prices on the server.
- Verify webhook signatures.
- Treat verified webhooks as the source of truth for payment status.
- Do not expose checkout until provider onboarding and compliance approval are complete.

## Digital fulfilment
- Keep PPTX files in private object storage.
- Issue short-lived signed download URLs only after a verified paid order.
- Add download limits, audit logging and support workflows.
- Never expose paid PPTX files under /public.

## Operations
- Review terms, privacy, refunds and license terms.
- Add rate limiting, secure headers, monitoring and analytics.
- Test mobile, accessibility, checkout failure handling and download permissions.
