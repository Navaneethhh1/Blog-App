# Debugging: Create Post Page Not Visible

## Quick Diagnosis

The create-post page is **protected** and requires you to be logged in as a **Writer**. If you see a blank page, it's likely one of these issues:

### Step 1: Check Your Authentication Status

Navigate to: **http://localhost:5174/test**

This test page will show you:
- ✅ Are you logged in?
- ✅ Are you a Writer or Reader?
- ✅ Is your token present?

### Step 2: Common Issues & Solutions

#### Issue 1: Not Logged In
**Symptom**: Test page shows "Not logged in"
**Solution**:
1. Go to http://localhost:5174/register
2. Create an account and select **Writer** role
3. After registration, you'll be auto-logged in
4. Try accessing /create-post again

#### Issue 2: Logged In as Reader
**Symptom**: Test page shows "Is Writer: No"
**Solution**:
1. Logout (click your avatar → Logout)
2. Register a new account with **Writer** role
3. Or login with an existing Writer account

#### Issue 3: Page Redirects to Home
**Symptom**: You get redirected to home page
**Reason**: The ProtectedRoute component redirects non-writers to home
**Solution**: Make sure you're logged in as a Writer (see Issue 2)

#### Issue 4: White/Blank Page
**Symptom**: Page loads but shows nothing
**Possible Causes**:
1. **CSS not loading** - Check browser console (F12) for errors
2. **JavaScript error** - Check console for red errors
3. **React Quill not loaded** - Check if `react-quill` is installed

**Solutions**:
```bash
# In vite-project directory
npm install react-quill --legacy-peer-deps
```

Then refresh the page (Ctrl+R or Cmd+R)

### Step 3: Verify You Can Access Create Post

**Prerequisites**:
- ✅ Logged in as Writer
- ✅ No console errors
- ✅ CSS is loading (you can see the header/footer)

**Test Access**:
1. Navigate to http://localhost:5174/create-post
2. You should see:
   - Page title: "Create New Post"
   - Title input field
   - Category dropdown
   - Rich text editor with toolbar
   - Cancel, Save as Draft, and Publish buttons

### Step 4: Check Browser Console

Press **F12** to open Developer Tools, then:
1. Go to **Console** tab
2. Look for any **red error messages**
3. Common errors to look for:
   - `Failed to fetch` - Backend not running
   - `Cannot read property of undefined` - JavaScript error
   - `@import must precede` - CSS error (should be fixed)
   - `Module not found: react-quill` - Missing dependency

### Step 5: Verify Backend is Running

The frontend needs the backend to fetch categories. Check:
1. Backend terminal shows: `🚀 Server is running on http://localhost:5000`
2. Test backend: Open http://localhost:5000/api/health in browser
3. Should see: `{"status":"ok","message":"Blog API is running"}`

## Quick Test Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5174
- [ ] Visited /test page - shows "Is Writer: Yes"
- [ ] No errors in browser console (F12)
- [ ] Can see header and footer (CSS is working)
- [ ] Tried accessing /create-post directly

## Still Not Working?

If none of the above helps, please check:

1. **Open browser console (F12)** and copy any error messages
2. **Check the test page** at /test and note what it shows
3. **Try these URLs** and tell me what happens:
   - http://localhost:5174/ (home page)
   - http://localhost:5174/register (registration)
   - http://localhost:5174/test (test page)
   - http://localhost:5174/create-post (create post)

## Expected Behavior

When everything works correctly:
1. Register as Writer → Auto-logged in
2. Header shows "Create Post" and "My Posts" links
3. Click "Create Post" → See the editor page
4. Can type title, select category, write content
5. Can save as draft or publish

## What "Not Visible" Might Mean

Please clarify what you see:
- **Blank white page** - CSS/JS error
- **Redirected to home** - Not logged in as writer
- **Spinner forever** - Backend connection issue
- **Login page** - Not authenticated
- **Something else** - Please describe!
