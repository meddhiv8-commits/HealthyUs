# Email Configuration for Forgot Password

Add to server/.env:

```
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=yourapp@gmail.com
EMAIL_PASS=your-app-password
```

For Gmail:

1. Enable 2FA
2. Generate App Password
3. Restart server

Test with nodemailer or Postman /api/auth/forgot-password
