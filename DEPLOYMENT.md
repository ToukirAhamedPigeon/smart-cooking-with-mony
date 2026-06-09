# Deployment Guide for Smart Cooking with Mony

## Environment Variables Required on Vercel

### Database
- `DATABASE_URL`: Your MongoDB Atlas connection string

### Authentication (Firebase)
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

### Security
- `JWT_SECRET`: Secret key for JWT tokens (use a strong random string)

### App Configuration
- `NEXT_PUBLIC_APP_URL`: Your production URL (https://your-domain.vercel.app)

### Optional (for future features)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: For email notifications
- `NEXT_PUBLIC_BKASH_NUMBER`: For displaying bKash payment number
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: For WhatsApp contact

## Deployment Steps

1. Push code to GitHub
2. Import repository in Vercel
3. Add all environment variables
4. Deploy
5. Run Prisma migrations on production:
   - Go to Vercel > Project > Settings > Environment Variables
   - Add all variables
   - Redeploy

## Post-Deployment Checklist

- [ ] Test authentication (Google sign-in)
- [ ] Test dark/light mode
- [ ] Test responsive design
- [ ] Check database connection
- [ ] Verify all images load correctly