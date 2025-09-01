# Schools Management — Next.js (app dir) — Simple image upload API

## Short description
This is a small Next.js app (app directory) that includes a server-side API endpoint to accept image uploads and save them to `public/schoolImages`. Uploaded images are served from `/schoolImages/<filename>`.

## Features
- Next.js app using the `app` directory
- API endpoint `POST /api/upload` that accepts multipart/form-data with an `image` field and writes files into `public/schoolImages`
- Simple server-side save using Node `fs` (synchronous write in current implementation)
- Basic error responses for missing files or save failures

## Prerequisites
- Node.js 18+ (recommended)
- npm (or yarn/pnpm)
- A terminal (PowerShell recommended on Windows)

## Quick start (development)
1. Install dependencies:
   ```powershell
   npm install
   ```
2. Run the dev server:
   ```powershell
   npm run dev
   ```
3. Open your browser:
   - http://localhost:3000 (app)
   - API endpoint: http://localhost:3000/api/upload

> Important: create upload directory if it doesn't exist
> Ensure the directory `public/schoolImages` exists and is writable by the process:
> ```powershell
> # from project root
> mkdir -Force .\public\schoolImages
> ```

## API — Upload image
- Endpoint: POST /api/upload
- Content type: multipart/form-data
- Field: `image` (file)

### Success response
- JSON: `{ "filename": "<saved-filename>" }`
- The file will be accessible at `/schoolImages/<saved-filename>`

### Error responses
- 400 when no file was uploaded
- 500 on server-side save error

### curl example (PowerShell)
```powershell
# Replace file path with an actual image path
curl -X POST http://localhost:3000/api/upload -F "image=@C:\path\to\your\image.jpg"
```

### Client example (browser / fetch)
```javascript
const fileInput = document.querySelector('input[type="file"]');
const fd = new FormData();
fd.append('image', fileInput.files[0]);

const res = await fetch('/api/upload', {
  method: 'POST',
  body: fd
});
const data = await res.json();
console.log(data); // { filename: '...' }
```

## Notes, security & improvements
- Currently uses `fs.writeFileSync` and no file-type validation — consider:
  - Validating MIME type and file size
  - Using streams or async writes for large files
  - Adding unique filename logic or storing metadata in a DB
  - Protecting the route with authentication if needed
- Consider storing images in cloud storage (S3, Cloudinary) for production
- Add proper error logging and rate limiting

## Project structure (relevant)
- `src/app/` — Next.js app pages and layout
- `src/app/api/upload/route.js` — upload handler (accepts `image` form-data)
- `public/schoolImages/` — saved uploaded images (create if missing)

## Troubleshooting
- 500 on upload:
  - Check server console for the stack trace
  - Ensure `public/schoolImages` exists and is writable
  - Verify Node version is supported
- 400 response:
  - Confirm the form uses field name `image` and actually contains a file

## License
- Add your preferred license (MIT recommended) or include license file.

## Completion summary
- README updated with setup, example requests (curl + client), notes and troubleshooting.
- If you want, I can also add this commit message and push it to the remote (will do next if you confirm).
