## Terminal Commands:

### Dev

In terminal: `npm run dev`

### TTF to WOFF2

In terminal: `npx woff2_compress.js in.ttf out.woff2`
oneliner bash script to process all files: `for file in *.otf; do [ -f "$file" ] && echo "Processing $file..." && npx woff2_compress.js "$file" "${file%.otf}.woff2" && echo "✓ Converted $file" || echo "✗ Failed to convert $file"; done`

## Notes:

- Install Tailwind CSS `npm install tailwindcss @tailwindcss/vite`
- Update `vite.config.js`