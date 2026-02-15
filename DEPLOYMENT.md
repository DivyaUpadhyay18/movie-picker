# 🚀 Deployment Guide

## Deploying Movie Picker to Production

This guide covers deploying both backend and frontend to production environments.

---

## Backend Deployment Options

### Option 1: Deploy to Heroku

#### Prerequisites
- Heroku CLI installed
- Heroku account
- Git repository

#### Steps

1. **Create Heroku app:**
   ```bash
   heroku create your-app-name
   ```

2. **Set environment variables:**
   ```bash
   heroku config:set OMDB_API_KEY=your_key
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set NODE_ENV=production
   ```

3. **Add Procfile to server directory:**
   ```bash
   echo "web: node server.js" > Procfile
   ```

4. **Update package.json scripts:**
   ```json
   {
     "scripts": {
       "start": "node server.js",
       "dev": "nodemon server.js"
     }
   }
   ```

5. **Deploy:**
   ```bash
   git push heroku main
   ```

6. **View logs:**
   ```bash
   heroku logs --tail
   ```

### Option 2: Deploy to Railway

1. Connect your GitHub repository
2. Create a new project on Railway
3. Set environment variables in dashboard
4. Deploy from main branch

### Option 3: Deploy to Render

1. Create account at https://render.com
2. New Web Service > Connect GitHub repo
3. Set environment variables
4. Deploy

### Option 4: Deploy to AWS EC2

1. **SSH into instance:**
   ```bash
   ssh -i key.pem ec2-user@instance-ip
   ```

2. **Install Node.js:**
   ```bash
   curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash
   sudo yum install -y nodejs
   ```

3. **Clone repository:**
   ```bash
   git clone your-repo-url
   cd movie-picker/server
   npm install --production
   ```

4. **Set environment variables:**
   ```bash
   nano .env
   # Add your variables
   ```

5. **Install PM2 for process management:**
   ```bash
   sudo npm install -g pm2
   pm2 start server.js --name "movie-picker"
   pm2 startup
   pm2 save
   ```

6. **Set up Nginx reverse proxy:**
   ```bash
   sudo yum install nginx
   sudo systemctl start nginx
   # Configure /etc/nginx/nginx.conf to proxy to localhost:5000
   ```

---

## Frontend Deployment Options

### Option 1: Deploy to Netlify

#### Using CLI
```bash
cd client
npm run build
netlify deploy --prod --dir=dist
```

#### Using Git
1. Connect GitHub repo to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy on push

### Option 2: Deploy to Vercel

1. Import project from GitHub
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Set environment variables
4. Deploy

### Option 3: Deploy to AWS S3 + CloudFront

1. **Build the app:**
   ```bash
   cd client
   npm run build
   ```

2. **Create S3 bucket:**
   ```bash
   aws s3 mb s3://your-bucket-name
   ```

3. **Upload files:**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

4. **Set up CloudFront** for CDN and HTTPS

5. **Configure bucket policy** for public read access

### Option 4: Deploy to GitHub Pages

1. Update `vite.config.js`:
   ```javascript
   export default defineConfig({
     base: '/movie-picker/',
     // ... other config
   })
   ```

2. Build and deploy:
   ```bash
   npm run build
   npm install --save-dev gh-pages
   ```

3. Add to `package.json`:
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

---

## Environment Variables for Production

### Backend (.env)
```bash
# Don't commit actual values to repository
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/movie-picker
OMDB_API_KEY=your_production_key
CORS_ORIGIN=https://your-frontend-domain.com
```

### Frontend (.env.production)
```bash
VITE_API_BASE_URL=https://your-backend-domain.com/api
```

---

## Database Setup

### MongoDB Atlas (Recommended)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Update `.env` with connection string

```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/movie-picker
```

---

## Performance Optimization

### Frontend
- Build: `npm run build` creates optimized bundle
- Use CDN for assets
- Enable Gzip compression
- Enable caching headers

### Backend
- Use production-grade Node process manager (PM2, Forever)
- Enable request compression
- Set up database connection pooling
- Use reverse proxy (Nginx)
- Monitor performance with APM tools

---

## SSL/HTTPS Setup

### Using Let's Encrypt with Nginx
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### Using AWS Certificate Manager
- Request certificate
- Validate domain
- Attach to CloudFront/ALB

---

## Monitoring & Logging

### Backend Monitoring
```bash
# Install APM tool
npm install --save elastic-apm-node

# Or use
pm2 logs movie-picker
```

### Frontend Monitoring
- Use Sentry for error tracking
- Use Google Analytics
- Use Datadog/New Relic for performance

---

## Database Backups

### MongoDB Atlas
- Automatic backups available
- Enable automated backups in settings
- Configure retention policy

### Manual Backup
```bash
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/movie-picker"
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net/movie-picker" dump/
```

---

## Security Checklist

- [ ] Use HTTPS everywhere
- [ ] Set secure environment variables
- [ ] Enable CORS only for trusted domains
- [ ] Use strong MongoDB passwords
- [ ] Enable IP whitelist for MongoDB
- [ ] Keep dependencies updated
- [ ] Use security headers
- [ ] Rate limiting on API
- [ ] Input validation on all endpoints
- [ ] Use secrets manager for sensitive data

---

## Troubleshooting Deployment

| Issue | Solution |
|-------|----------|
| 502 Bad Gateway | Check backend server is running and accessible |
| CORS errors | Update CORS_ORIGIN in backend .env |
| Cannot connect to DB | Verify connection string and firewall rules |
| Build fails | Clear cache: `npm run build --clean` |
| Blank page frontend | Check console for API URL errors |

---

## Continuous Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy
        run: |
          # Your deployment script here
```

---

## Cost Estimation

- **Frontend:** Free tier options (Netlify, Vercel free)
- **Backend:** $7-15/month (Heroku, Railway, Render)
- **Database:** Free tier (MongoDB Atlas)
- **Domain:** $10-15/year

**Total Monthly: ~$7-15** (using free tier services)

---

**Ready to deploy! Choose the option that best fits your needs.** 🚀
