# Deployment Guide

Production deployment procedures for IMA Systems.

## Overview

IMA Systems uses a dual-deployment architecture:
- **Frontend**: Vercel (automatic on push to main)
- **Backend**: AWS Amplify (manual trigger)

---

## Pre-Deployment Checklist

- [ ] All tests passing: `pytest tests/` (backend) + `npm test` (frontend)
- [ ] Code reviewed and merged to main branch
- [ ] Environment variables configured in production
- [ ] Database migrations tested
- [ ] No console errors/warnings
- [ ] Latest dependency versions installed

---

## Frontend Deployment (Vercel)

### Automatic Deployment

Changes pushed to `main` branch automatically deploy:

```bash
git push origin main
```

Vercel handles:
- Building Next.js project
- Running linter
- Deploying to CDN
- Managing SSL certificates

### Manual Deployment

If needed:

```bash
cd website

# Install Vercel CLI
npm i -g vercel

# Deploy to production
vercel --prod
```

### Configuration

Vercel environment variables (in Vercel dashboard):
```
NEXT_PUBLIC_API_URL=https://api.imasystems.ai/api
```

### Monitor Deployment

1. Check Vercel dashboard: https://vercel.com/dashboard
2. View logs: Click deployment → Logs
3. Test endpoint: https://imasystems.ai

---

## Backend Deployment (AWS Amplify)

### Prerequisites

- AWS CLI configured
- AWS Amplify app ID: `d2hpwj8zshf98p`
- AWS credentials with Amplify permissions

### Deploy Backend

```bash
# From project root
aws amplify start-job \
  --app-id d2hpwj8zshf98p \
  --branch-name main \
  --job-type RELEASE

# Check status
aws amplify get-job \
  --app-id d2hpwj8zshf98p \
  --branch-name main \
  --job-id <JOB_ID>
```

### Configuration

AWS Amplify environment variables (set in Amplify console):
```
DATABASE_URL=postgresql://user:pass@host:5432/imasystems
SECRET_KEY=<generated-secure-key>
DEBUG=False
API_HOST=0.0.0.0
API_PORT=8080
CORS_ORIGINS=https://imasystems.ai
LOG_LEVEL=INFO
```

### Verify Deployment

```bash
# Health check
curl https://api.imasystems.ai/health

# API docs (if enabled)
curl https://api.imasystems.ai/docs
```

---

## Database Setup (Production)

### Initialize Database

First-time setup only:

```bash
# Connect to production database
export DATABASE_URL=postgresql://user:pass@host:5432/imasystems

# Apply migrations
cd backend && alembic upgrade head

# Create initial admin user
python create_admin_user.py admin admin@imasystems.ai <secure-password>
```

### Running Migrations

For schema updates:

```bash
# On local machine with production database access
export DATABASE_URL=postgresql://...
alembic upgrade head
```

Or via AWS Lambda/Amplify:
```bash
# Trigger migration job in Amplify console
# Run: alembic upgrade head
```

### Backup Database

```bash
# PostgreSQL backup
pg_dump -h host -U user imasystems > backup_$(date +%Y%m%d).sql

# AWS RDS backup (via console or CLI)
aws rds create-db-snapshot \
  --db-instance-identifier imasystems \
  --db-snapshot-identifier imasystems-backup-$(date +%Y%m%d)
```

---

## SSL Certificates

### Frontend (Vercel)

Automatic:
- Vercel manages SSL certificates
- Auto-renewal
- No action needed

### Backend (AWS Amplify)

Automatic:
- AWS Certificate Manager manages certificates
- Auto-renewal
- No action needed

### Custom Domains

1. **Frontend**: Configure in Vercel dashboard
2. **Backend**: Configure in Amplify console
3. Update DNS records to point to Vercel/Amplify

---

## Monitoring

### Health Checks

```bash
# Frontend
curl https://imasystems.ai/

# Backend
curl https://api.imasystems.ai/health
```

### CloudWatch Logs

Monitor backend logs:

```bash
# View recent logs
aws logs tail /aws/amplify/imasystems --follow

# Search for errors
aws logs filter-log-events \
  --log-group-name /aws/amplify/imasystems \
  --filter-pattern "ERROR"
```

### Database Monitoring

AWS RDS Console:
- CPU utilization
- Database connections
- Storage usage
- Performance Insights

---

## Rollback Procedures

### Frontend Rollback

1. Go to Vercel dashboard
2. Select deployment before issue
3. Click "Redeploy"

Or via CLI:
```bash
vercel --prod --target production <COMMIT_HASH>
```

### Backend Rollback

1. Go to AWS Amplify console
2. Select previous deployment
3. Click "Redeploy"

Or via CLI:
```bash
aws amplify start-job \
  --app-id d2hpwj8zshf98p \
  --branch-name main \
  --job-type RELEASE \
  --source-url <PREVIOUS_COMMIT>
```

### Database Rollback

```bash
# Undo last migration
alembic downgrade -1

# Restore from backup
psql imasystems < backup_YYYYMMDD.sql
```

---

## Common Issues

### Frontend Deployment Fails

**Build Error:**
1. Check `npm run build` locally
2. Verify all dependencies are installed
3. Check environment variables in Vercel

**Runtime Error:**
1. Check browser console for errors
2. Review Vercel deployment logs
3. Test API connectivity

### Backend Deployment Fails

**Build Error:**
1. Run `pytest tests/` locally
2. Check `requirements.txt`
3. Review AWS Amplify logs

**Runtime Error:**
1. Check CloudWatch logs
2. Verify database connectivity
3. Check environment variables

### Database Connection Issues

```bash
# Test connection
psql postgresql://user:pass@host:5432/imasystems

# Check current migrations
alembic current

# See migration history
alembic history
```

---

## Post-Deployment Verification

After deployment, verify:

1. **Frontend Load:**
   - Page loads without 404s
   - Styles applied correctly
   - Images display

2. **API Connectivity:**
   - Health check responds
   - Login endpoint works
   - Patent endpoints accessible

3. **Database:**
   - Migrations applied
   - No connection errors
   - Data persists

4. **Security:**
   - HTTPS enforced
   - CORS properly configured
   - Auth tokens valid

---

## Disaster Recovery

### Complete Data Loss

1. Restore latest database backup
2. Redeploy backend
3. Clear frontend cache (Vercel)
4. Test all functionality

### Compromised Credentials

1. Rotate all secrets immediately
2. Update environment variables
3. Redeploy both frontend and backend
4. Invalidate existing auth tokens

### Service Outage

1. Check service status pages:
   - Vercel: https://www.vercel.com/status
   - AWS: https://status.aws.amazon.com

2. If external service issue, wait and monitor
3. If internal issue, check logs and rollback if needed

---

## Scheduled Maintenance

### Backup Schedule

- **Daily**: Automated RDS snapshots
- **Weekly**: Manual backup to S3
- **Monthly**: Verify backup restoration

### Update Schedule

- Frontend: Deploy updates as needed (auto)
- Backend: Schedule during low-traffic hours
- Dependencies: Update monthly, test before deploying

### Log Retention

- CloudWatch: 30 days
- Vercel: 7 days
- Archive to S3 for long-term storage

---

## Security Checklist

Production environment:
- [ ] SSL certificates valid and auto-renewing
- [ ] Environment variables secured (not in code)
- [ ] Database password strong (20+ characters)
- [ ] Secret key cryptographically secure
- [ ] CORS origins restricted
- [ ] DEBUG=False
- [ ] Error messages don't expose internals
- [ ] Auth tokens have expiration
- [ ] Regular security audits scheduled

---

## Contacts & Resources

- Vercel Support: https://vercel.com/support
- AWS Support: https://console.aws.amazon.com/support
- Amplify Docs: https://docs.amplify.aws
- PostgreSQL Docs: https://www.postgresql.org/docs

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2024-02-21 | Initial production deployment |
