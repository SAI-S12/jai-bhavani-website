# Jai Bhavani Housekeeping Works – website

One-page company website built with React + Vite.

```bash
npm install
npm run dev      # http://localhost:4050
npm run build    # static files in dist/ – upload these to any web host
```

- All text (services, staff roles, machines, phone numbers) lives in `src/data.js`.
- Each page section is a component in `src/components/`.
- Images are in `public/img/`.
- The quote form does not send anything yet: wire `submit` in `src/components/Contact.jsx` to a form service or WhatsApp.
