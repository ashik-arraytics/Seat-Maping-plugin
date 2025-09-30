# Troubleshooting Guide

## React Konva Error: "Cannot read properties of undefined (reading 'isBatchingLegacy')"

This error typically occurs due to React version compatibility issues. Here's how to fix it:

### 1. Rebuild the Plugin

```bash
cd /wp-content/plugins/seat-mapping-plugin
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 2. Check WordPress React Version

Make sure WordPress is using React 18. You can check this in your browser's developer console:

```javascript
console.log(React.version); // Should show 18.x.x
```

### 3. Clear Browser Cache

- Hard refresh the page (Ctrl+F5 or Cmd+Shift+R)
- Clear browser cache completely
- Try in incognito/private mode

### 4. Test Konva Integration

1. Go to **Seat Mapping** → **Seat Map Builder** in WordPress admin
2. Click **"Show Konva Test"** button
3. You should see draggable shapes (red rectangle, green circle, blue rectangle)
4. If you can drag them, Konva is working correctly

### 5. Check Browser Console

Open browser developer tools (F12) and look for:

- JavaScript errors
- Missing dependencies
- Network errors when loading scripts

### 6. Alternative: Use WordPress React

If the issue persists, the plugin now uses WordPress's built-in React instead of bundling its own. This should resolve compatibility issues.

### 7. Manual Testing

If the admin interface still doesn't work, try this simple test:

1. Create a new page in WordPress
2. Add this shortcode: `[seat_booking]`
3. View the page on the frontend
4. Check if the seat booking interface loads

### 8. Common Issues and Solutions

**Issue**: "React is not defined"
**Solution**: Make sure WordPress React scripts are enqueued properly

**Issue**: "Konva is not defined"
**Solution**: Check that react-konva is properly installed and built

**Issue**: White screen in admin
**Solution**: Check browser console for JavaScript errors

**Issue**: Components not rendering
**Solution**: Verify that the build process completed successfully

### 9. Debug Mode

To enable debug mode, add this to your wp-config.php:

```php
define('WP_DEBUG', true);
define('WP_DEBUG_LOG', true);
define('WP_DEBUG_DISPLAY', false);
```

Then check `/wp-content/debug.log` for any PHP errors.

### 10. Contact Support

If none of these solutions work, please provide:

- WordPress version
- PHP version
- Browser and version
- Console error messages
- Steps to reproduce the issue
