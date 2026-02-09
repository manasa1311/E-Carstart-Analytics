# 🚀 Quick Setup Guide - Dashboard & Video URLs

This guide will help you quickly add your dashboard and video URLs directly into the website code.

## 📊 Step 1: Add Your Dashboard

### Find the Dashboard Section in index.html

1. Open `index.html` in any text editor (Notepad, VS Code, Sublime, etc.)
2. Press `Ctrl+F` (or `Cmd+F` on Mac)
3. Search for: `YOUR_DASHBOARD_URL_HERE`
4. You'll find this code around line 240-250:

```html
<iframe id="dashboardFrame" 
        src="YOUR_DASHBOARD_URL_HERE" 
        style="width: 100%; height: 600px; border: none;" 
        allowfullscreen>
</iframe>
```

### Replace with Your Dashboard URL

**For Tableau Public:**
```html
<iframe id="dashboardFrame" 
        src="https://public.tableau.com/views/YourDashboardName/Sheet1?:embed=y&:display_count=yes&:showVizHome=no" 
        style="width: 100%; height: 600px; border: none;" 
        allowfullscreen>
</iframe>
```

**For Power BI:**
```html
<iframe id="dashboardFrame" 
        src="https://app.powerbi.com/view?r=YOUR_REPORT_ID" 
        style="width: 100%; height: 600px; border: none;" 
        allowfullscreen>
</iframe>
```

**For Google Looker Studio:**
```html
<iframe id="dashboardFrame" 
        src="https://lookerstudio.google.com/embed/reporting/YOUR_REPORT_ID/page/PAGE_ID" 
        style="width: 100%; height: 600px; border: none;" 
        allowfullscreen>
</iframe>
```

### 💡 Tips for Dashboard Integration

- **Tableau Public**: Go to your viz → Share → Copy Embed Code → Use the URL from the src attribute
- **Power BI**: Go to File → Embed → Publish to Web → Copy the embed URL
- **Make sure "allowfullscreen" is enabled** for best user experience
- **Adjust height**: Change `600px` to `700px` or `800px` if needed

---

## 🎬 Step 2: Add Your Story Video

### Find the Story Section in index.html

1. Still in `index.html`
2. Search for: `OPTION 1: YouTube Video`
3. You'll find this around line 470-520

### Choose Your Video Platform

#### OPTION A: YouTube Video

1. **Find the YouTube section:**
```html
<!-- OPTION 1: YouTube Video - Uncomment and add your YouTube video ID -->
<!--
<iframe 
    class="w-100 rounded-4" 
    style="height: 500px;" 
    src="https://www.youtube.com/embed/YOUR_YOUTUBE_VIDEO_ID" 
    frameborder="0" 
    allowfullscreen>
</iframe>
-->
```

2. **Remove the comment tags** (Remove `<!--` and `-->`)
3. **Replace YOUR_YOUTUBE_VIDEO_ID** with your actual video ID

Example:
```html
<!-- OPTION 1: YouTube Video -->
<iframe 
    class="w-100 rounded-4" 
    style="height: 500px;" 
    src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
    frameborder="0" 
    allowfullscreen>
</iframe>
```

**How to get YouTube Video ID:**
- From URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- Video ID is: `dQw4w9WgXcQ` (everything after `v=`)

#### OPTION B: Vimeo Video

1. **Find the Vimeo section**
2. **Remove the comment tags**
3. **Replace YOUR_VIMEO_VIDEO_ID**

Example:
```html
<!-- OPTION 2: Vimeo Video -->
<iframe 
    class="w-100 rounded-4" 
    style="height: 500px;" 
    src="https://player.vimeo.com/video/123456789" 
    frameborder="0" 
    allowfullscreen>
</iframe>
```

**How to get Vimeo Video ID:**
- From URL: `https://vimeo.com/123456789`
- Video ID is: `123456789`

#### OPTION C: Direct MP4 Video File

1. **Find the Direct MP4 section**
2. **Remove the comment tags**
3. **Replace YOUR_VIDEO_URL.mp4** with your video file path

Example:
```html
<!-- OPTION 3: Direct MP4 Video -->
<video class="w-100 rounded-4" controls>
    <source src="videos/ev-story.mp4" type="video/mp4">
    Your browser does not support the video tag.
</video>
```

### Important: Remove the Placeholder

After adding your video, you should **DELETE or COMMENT OUT** this section:

```html
<!-- OPTION 4: Placeholder Image (Default) - Remove when you add your video -->
<div class="video-placeholder-wrapper">
    <img src="https://images.unsplash.com/photo-1617788138017-80ad40651399..." 
         alt="EV Story" 
         class="img-fluid rounded-4">
    ...
</div>
```

Either delete it entirely, or wrap it in comments:
```html
<!--
<div class="video-placeholder-wrapper">
...
</div>
-->
```

---

## ✅ Checklist

Before you save and test:

- [ ] Dashboard URL is correctly added (no "YOUR_DASHBOARD_URL_HERE" remaining)
- [ ] Dashboard iframe is NOT commented out
- [ ] Video option chosen (YouTube, Vimeo, or MP4)
- [ ] Video section is uncommented (no `<!--` or `-->` around it)
- [ ] Video ID or URL is correctly added
- [ ] Placeholder image section is removed or commented out
- [ ] File is saved

---

## 🧪 Testing Your Changes

1. **Save** the `index.html` file
2. **Open** it in a web browser (Chrome, Firefox, Edge, Safari)
3. **Navigate** to Dashboard section - Does your dashboard load?
4. **Navigate** to Story section - Does your video play?
5. **Check mobile view** - Use browser DevTools (F12) to test responsive design

---

## 🐛 Troubleshooting

### Dashboard Not Loading?

**Problem**: Dashboard shows blank or error
**Solutions**:
- Check if the URL allows embedding (some dashboards block iframe embedding)
- For Tableau: Make sure you're using the embed URL, not the regular view URL
- For Power BI: Ensure you've published to web (not just shared)
- Check browser console (F12) for any errors

### Video Not Playing?

**Problem**: Video doesn't show or play
**Solutions**:
- Verify the video ID is correct
- For YouTube: Video must not be private or age-restricted
- For Vimeo: Check privacy settings allow embedding
- For MP4: Ensure the file path is correct and file exists
- Make sure you removed the comment tags (`<!--` and `-->`)

### Both Not Showing?

**Problem**: Still seeing placeholders
**Solutions**:
- Make sure you **saved the file** after making changes
- **Hard refresh** the browser: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
- Check that you removed ALL comment tags around your code
- Verify the placeholder sections are deleted or commented out

---

## 📋 Complete Example

Here's a complete, working example with both dashboard and video:

```html
<!-- DASHBOARD SECTION (around line 245) -->
<iframe id="dashboardFrame" 
        src="https://public.tableau.com/views/EVChargingAnalysis2024/MainDashboard?:embed=y&:display_count=yes&:showVizHome=no" 
        style="width: 100%; height: 600px; border: none;" 
        allowfullscreen>
</iframe>

<!-- STORY SECTION (around line 475) -->
<iframe 
    class="w-100 rounded-4" 
    style="height: 500px;" 
    src="https://www.youtube.com/embed/Z2R8y0FjEG0" 
    frameborder="0" 
    allowfullscreen>
</iframe>
```

---

## 💡 Pro Tips

1. **Test locally first** before deploying to a server
2. **Use browser DevTools** (F12) to debug any issues
3. **Check video/dashboard permissions** - they must allow embedding
4. **Keep a backup** of the original HTML file
5. **Use descriptive comments** to remember what you changed

---

## 🆘 Need More Help?

- Check the main README.md for additional customization options
- Review the HTML comments in index.html for inline guidance
- Test with sample URLs first to make sure everything works

---

**Happy Coding! 🚀**

Your E-CarStart website will look amazing with your custom dashboard and video!