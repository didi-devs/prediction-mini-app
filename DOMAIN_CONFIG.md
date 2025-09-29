# 🌐 Domain Configuration

## **Current Production Domain**
```
https://prediction-market.vercel.app
```

## **Files Updated with Production Domain**

### **1. Farcaster Protocol Files**
- ✅ `.well-known/farcaster.json` - All image and URL references updated
- ✅ `public/farcaster-frame.html` - Frame meta tags and JavaScript functions updated

### **2. Documentation Files**
- ✅ `FARCASTER_DEPLOYMENT_CHECKLIST.md` - Image asset URLs updated
- ✅ `README.md` - Production URLs section added

## **How to Change Domain**

If you need to change the domain (e.g., to your own custom domain), follow these steps:

### **Option 1: Search and Replace (Recommended)**
```bash
# Replace all instances of the current domain
find . -type f -name "*.md" -o -name "*.json" -o -name "*.html" | xargs sed -i 's/prediction-market\.vercel\.app/YOUR_NEW_DOMAIN/g'
```

### **Option 2: Manual Update**
Update these files manually:
1. `.well-known/farcaster.json`
2. `public/farcaster-frame.html`
3. `FARCASTER_DEPLOYMENT_CHECKLIST.md`
4. `README.md`
5. `DOMAIN_CONFIG.md` (this file)

### **Option 3: Use Environment Variable**
You can also set up environment variables in your deployment platform:
```env
PRODUCTION_DOMAIN=https://yourdomain.com
```

## **Required Image Assets**

When you deploy, ensure these images are available at:
- `https://yourdomain.com/frame-image.png` (1200x630px)
- `https://yourdomain.com/og-image.png` (1200x630px)
- `https://yourdomain.com/twitter-image.png` (1200x630px)
- `https://yourdomain.com/icon.png` (512x512px)
- `https://yourdomain.com/splash.png` (1024x1024px)
- `https://yourdomain.com/hero.png` (1920x1080px)

## **Domain Verification Checklist**

- [ ] Domain is accessible and loads correctly
- [ ] SSL certificate is installed and working
- [ ] All image assets are uploaded and accessible
- [ ] Farcaster frame loads correctly
- [ ] API endpoints respond correctly
- [ ] Frame interactions work as expected

## **Next Steps After Domain Change**

1. **Update this file** with your new domain
2. **Upload image assets** to your domain
3. **Test Farcaster frame** functionality
4. **Verify all links** work correctly
5. **Update deployment checklist** status

---

**Note**: The current domain `prediction-market.vercel.app` is a placeholder. Replace it with your actual production domain before deploying.
