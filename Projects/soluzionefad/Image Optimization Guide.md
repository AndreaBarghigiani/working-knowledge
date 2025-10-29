# Image Optimization Implementation Guide

This guide provides specific recommendations on where and how to implement the new image optimization components and utilities in your project.

## 🎯 Quick Reference

### New Components
- **`OptimizedImage`** - Single images with loading states and error handling
- **`ResponsiveImage`** - Desktop/mobile image variants (already enhanced)
- **Enhanced `Hero`** - Already optimized with priority loading

### New Utilities
- **`getImageSizes(breakpoints)`** - Generate responsive sizes attributes
- **`shouldPrioritizeImage(index, isHero)`** - Smart priority loading detection
- **`getImageQuality(usage)`** - Quality settings by usage type
- **`getStrapiImageSizes(image)`** - Access Strapi's different image formats

---

## 🚀 Implementation Opportunities

### **High Priority - Immediate Impact**

#### 1. **Blog Post Images** 📰
**File**: `/src/components/pages/blog/PostCard/index.tsx`

**Current Issue**: Basic Image component without optimization
```tsx
// Lines 96-100 - Current implementation
<Image
  alt={blog.featured_image.alternativeText || ""}
  width={390}
  height={260}
  src={getImageUrl(blog.featured_image.url)}
  className="object-cover md:w-full rounded"
/>
```

**✅ Recommended Fix**:
```tsx
import { OptimizedImage } from "@/components/ui";
import { shouldPrioritizeImage, getImageSizes, getImageQuality } from "@/lib/utils/strapiImage";

// In component:
{blog.featured_image && (
  <OptimizedImage
    image={blog.featured_image}
    priority={shouldPrioritizeImage(0, false)} // First post in list gets priority
    sizes={getImageSizes({ 
      mobile: "100vw", 
      tablet: "50vw", 
      desktop: isFeatured ? "390px" : "288px" 
    })}
    quality={getImageQuality('content')}
    className={cn("object-cover md:w-full rounded", {
      "rounded-2xl": isFeatured,
    })}
  />
)}
```

**Benefits**: Loading states, proper sizing, priority for above-the-fold posts

---

#### 2. **MediaText Component Images** 🖼️
**File**: `/src/components/ui/MediaText/index.tsx`

**Current Issues**: Two separate Image components without optimization

**✅ Recommended Fix**:
```tsx
import { OptimizedImage } from "@/components/ui";
import { getImageQuality } from "@/lib/utils/strapiImage";

// Replace lines 38-47 (custom_icon):
{props.custom_icon && (
  <OptimizedImage
    image={props.custom_icon}
    quality={getImageQuality('thumbnail')}
    sizes="64px"
    className={cn("object-contain object-center w-16 h-16 xs:mx-auto", {
      "mr-auto": props.icon_position === "left",
      "ml-auto": props.icon_position === "right",
    })}
  />
)}

// Replace lines 99-105 (main image):
{props.image && (
  <OptimizedImage
    image={props.image}
    quality={getImageQuality('content')}
    sizes={getImageSizes({ mobile: "100vw", tablet: "50vw", desktop: "50vw" })}
    className="object-contain object-center w-full h-full"
  />
)}
```

---

#### 3. **Case Studies Section** 📊
**File**: `/src/components/shared/CaseStudiesSection/index.tsx`

**Current Issue**: Basic Image without optimization
```tsx
// Lines 39-45
<Image
  src={getImageUrl(card.index_card.image.url) ?? ""}
  alt={card.index_card.image.alternativeText ?? ""}
  width={card.index_card.image.width}
  height={card.index_card.image.height}
  className="object-cover rounded-2xl aspect-video border border-transparent transition-all group-hover:border-dark-100"
/>
```

**✅ Recommended Fix**:
```tsx
import { OptimizedImage } from "@/components/ui";
import { shouldPrioritizeImage, getImageSizes, getImageQuality } from "@/lib/utils/strapiImage";

// In the map function:
{card.index_card.image && (
  <OptimizedImage
    image={card.index_card.image}
    priority={shouldPrioritizeImage(index, false)}
    sizes={getImageSizes({ mobile: "100vw", tablet: "50vw", desktop: "50vw" })}
    quality={getImageQuality('content')}
    className="object-cover rounded-2xl aspect-video border border-transparent transition-all group-hover:border-dark-100"
  />
)}
```

---

#### 4. **Partners Section Logos** 🏢
**File**: `/src/components/pages/home/PartnersSection/index.tsx`

**Current Issues**: Multiple unoptimized images

**✅ Recommended Fixes**:

**Institute Logos** (Lines 79-87):
```tsx
import { OptimizedImage } from "@/components/ui";
import { getImageQuality } from "@/lib/utils/strapiImage";

// Replace the Image component:
<OptimizedImage
  image={{ 
    url, 
    alternativeText, 
    width: 90, 
    height: 30 
  }}
  quality={getImageQuality('thumbnail')}
  sizes="90px"
  className="h-auto w-auto max-h-[30px] max-w-[95px] select-none pointer-events-auto"
/>
```

**Trust Logo** (Lines 160-166):
```tsx
<OptimizedImage
  image={trust.logo}
  quality={getImageQuality('content')}
  sizes="(max-width: 640px) 150px, 200px"
  className="mx-auto"
/>
```

---

### **Medium Priority - Content Enhancement**

#### 5. **Navigation Banners** 🧭
**Files**: 
- `/src/components/layout/Header/NavMenuCMS/NavMenuBannerCMS.tsx`
- `/src/components/layout/Header/NavMenu/NavMenuBanner.tsx`

**✅ Recommended Fix**:
```tsx
import { OptimizedImage } from "@/components/ui";
import { getImageQuality } from "@/lib/utils/strapiImage";

{image && (
  <OptimizedImage
    image={image}
    priority={false} // These are typically below fold
    sizes="175px"
    quality={getImageQuality('thumbnail')}
    className="animate-fadeIn w-full object-contain"
  />
)}
```

---

#### 6. **User Avatars** 👤
**File**: `/src/components/ui/UserCard/index.tsx`

**Current Issue**: Basic Image component for user avatars

**✅ Recommended Fix**:
```tsx
// Check current implementation and replace with:
<OptimizedImage
  image={avatar}
  quality={getImageQuality('thumbnail')}
  sizes="80px" // or whatever size you use
  className="rounded-full"
/>
```

---

#### 7. **Header Logos** 🏷️
**Files**: 
- `/src/components/layout/Header/index.tsx`
- `/src/components/layout/Header/MobileNavMenuCMS/index.tsx`

**✅ Recommended Fix**:
```tsx
<OptimizedImage
  image={logoImage}
  priority={true} // Header logos are critical
  sizes="(max-width: 640px) 120px, 200px"
  quality={getImageQuality('content')}
  className="h-auto"
/>
```

---

### **Low Priority - Polish & Enhancement**

#### 8. **Scrolling Logos** 🔄
**Files**: 
- `/src/components/shared/ScrollingLogo/index.tsx`
- `/src/components/shared/TwoSidedScrollingLogo/index.tsx`

**Note**: These are already using optimized patterns with proper sizing. Consider adding:
```tsx
quality={getImageQuality('thumbnail')}
```

#### 9. **Footer Images** 🦶
**File**: `/src/components/layout/Footer/FooterNav/index.tsx`

**Check and optimize any images in the footer with OptimizedImage**

---

## 🛠️ Implementation Patterns

### **1. Priority Loading Strategy**
```tsx
import { shouldPrioritizeImage } from "@/lib/utils/strapiImage";

// Hero images
priority={true}

// First few items in lists
priority={shouldPrioritizeImage(index, false)}

// Below-the-fold content
priority={false}
```

### **2. Responsive Sizing**
```tsx
import { getImageSizes } from "@/lib/utils/strapiImage";

// Blog posts
sizes={getImageSizes({ 
  mobile: "100vw", 
  tablet: "50vw", 
  desktop: "390px" 
})}

// Content images
sizes={getImageSizes({ 
  mobile: "100vw", 
  tablet: "50vw", 
  desktop: "33vw" 
})}

// Fixed size elements (logos, icons)
sizes="64px"
```

### **3. Quality by Usage**
```tsx
import { getImageQuality } from "@/lib/utils/strapiImage";

quality={getImageQuality('hero')}      // 85 - High quality
quality={getImageQuality('content')}   // 75 - Standard
quality={getImageQuality('thumbnail')} // 60 - Compressed
quality={getImageQuality('background')} // 70 - Balanced
```

### **4. Strapi Image Formats**
```tsx
import { getStrapiImageSizes } from "@/lib/utils/strapiImage";

// Access different Strapi formats
const formats = getStrapiImageSizes(image);
// formats.thumbnail, formats.small, formats.medium, formats.large
```

---

## 🎯 Quick Implementation Checklist

### **Week 1 - High Impact**
- [x] ✅ Blog PostCard component (`PostCard/index.tsx`)
- [x] ✅ MediaText component (`MediaText/index.tsx`)
- [ ] ✅ Case Studies section (`CaseStudiesSection/index.tsx`)

### **Week 2 - Content Enhancement**
- [ ] ✅ Partners section logos (`PartnersSection/index.tsx`)
- [ ] ✅ Navigation banners (`NavMenuCMS/NavMenuBannerCMS.tsx`)
- [ ] ✅ User avatars (`UserCard/index.tsx`)

### **Week 3 - Polish**
- [ ] ✅ Header components
- [ ] ✅ Footer components
- [ ] ✅ Any remaining Image components

---

## 📊 Expected Performance Improvements

### **Before Optimization**
- ❌ No lazy loading for non-critical images
- ❌ No responsive sizing (oversized images)
- ❌ No loading states (flickering)
- ❌ No error handling
- ❌ No format optimization

### **After Optimization**
- ✅ Smart priority loading
- ✅ Responsive images with proper sizes
- ✅ Smooth loading transitions
- ✅ Graceful error handling
- ✅ WebP/AVIF format support
- ✅ Reduced bandwidth usage
- ✅ Improved Core Web Vitals

---

## 🔧 Testing Your Implementation

### **1. Visual Testing**
- Check loading states appear smoothly
- Verify images don't flicker during load
- Test error states with broken image URLs

### **2. Performance Testing**
- Use Chrome DevTools Network tab
- Enable "Slow 3G" to test loading states
- Check Core Web Vitals in Lighthouse

### **3. Responsive Testing**
- Test on different screen sizes
- Verify appropriate image sizes are loaded
- Check that mobile images load on mobile devices

---

## 💡 Pro Tips

1. **Start with high-traffic pages** (blog posts, case studies)
2. **Use priority=true sparingly** (only above-the-fold content)
3. **Test loading states** on slow connections
4. **Monitor bundle size** - OptimizedImage adds minimal overhead
5. **Check Network tab** to verify WebP/AVIF formats are served

---

This implementation will significantly improve your image loading performance while maintaining the existing visual design. Focus on the high-priority items first for maximum impact!