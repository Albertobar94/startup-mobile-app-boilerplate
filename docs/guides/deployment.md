# Deployment Guide

## Mobile App

### EAS Build

Builds are configured in `apps/mobile/eas.json`:

- **development**: Dev client with simulator support
- **preview**: Internal distribution for testing
- **production**: Store-ready builds

```bash
# Preview build
cd apps/mobile && eas build --profile preview --platform all

# Production build
cd apps/mobile && eas build --profile production --platform all
```

### EAS Submit

```bash
# Submit to App Store
cd apps/mobile && eas submit --platform ios --latest

# Submit to Google Play
cd apps/mobile && eas submit --platform android --latest
```

### OTA Updates

```bash
cd apps/mobile && eas update --branch production --message "Bug fix"
```

## Web Apps

### Marketing Site

Deployed to Vercel via GitHub Actions on push to `main`.

Required secrets:
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_MARKETING_PROJECT_ID`

### Documentation Site

Same as marketing, with `VERCEL_DOCS_PROJECT_ID`.

## Supabase

### Production Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Link: `npx supabase link --project-ref <ref>`
3. Push migrations: `npx supabase db push`
4. Update environment variables with production URLs

## CI/CD

GitHub Actions workflows:

| Workflow | Trigger | Action |
|----------|---------|--------|
| `ci.yml` | Push/PR to main | Lint, type check, build, test |
| `deploy-marketing.yml` | Push to main | Deploy marketing to Vercel |
| `deploy-docs.yml` | Push to main | Deploy docs to Vercel |
| `eas-build.yml` | Push to main / manual | EAS Build |
| `eas-update.yml` | Push to main | OTA update |
| `eas-submit.yml` | Manual | Store submission |
