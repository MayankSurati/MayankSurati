# Mayank Surati: Developer Portfolio

React, Vite, Tailwind CSS, Framer Motion and Lucide. One page, so no router.

## Run locally
Requires Node 20.19+ or 22.12+.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production files in dist/
    npm run preview

## Before you publish
- [ ] `src/data/profile.js`: email, phone, GitHub, LinkedIn, jobs, project details
- [ ] Replace every `[bracketed]` placeholder (site and resume)
- [ ] Photo: add `public/images/profile.webp` (about 800x960) and set `photo` to `/images/profile.webp`
- [ ] Screenshots: about 1280x720 WebP in `public/images/`, set each project's `image`
- [ ] Replace `public/Mayank_Surati_Resume.pdf` with your completed resume
- [ ] Remove a second job entry if you have only one employer to show
- [ ] Check that you may publicly name client or employer projects and show their screenshots
- [ ] A phone number on a public page attracts spam; leaving `phone` empty shows a placeholder,
      so delete that row in `src/sections/Contact.jsx` if you prefer not to publish it
- [ ] `index.html`: after deploying, make `og:image` an absolute URL and add
      `<link rel="canonical" href="https://your-domain/">`

## Structure
    public/            static files: resume PDF, images, favicon, robots.txt
    src/data/          profile.js (content), contact.js (validation and sending)
    src/components/    reusable UI
    src/sections/      page sections
    src/hooks/         theme switcher

## Contact form
Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT`, then rebuild.
The form sends a JSON POST: `{ name, email, message }`. Any 2xx response counts as success.
- Formspree or similar: paste the form URL.
- Your own Laravel route (`routes/api.php`), with CORS allowing your site's domain:

      Route::post('/contact', function (Illuminate\Http\Request $request) {
          $data = $request->validate([
              'name' => 'required|string|min:2|max:100',
              'email' => 'required|email|max:150',
              'message' => 'required|string|min:10|max:3000',
          ]);
          Mail::raw($data['message'], fn ($m) => $m->to('you@example.com')
              ->replyTo($data['email'], $data['name'])->subject('Portfolio enquiry'));
          return response()->json(['ok' => true]);
      })->middleware('throttle:5,1');

Without an endpoint the form opens the visitor's email app (if `email` is set),
otherwise it says nothing was sent. The browser checks and hidden spam field are
not security: validate and rate-limit on the server. `VITE_` values are public,
so never put a secret in them.

## Deploy
### Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New > Project > import the repository (Vite is detected).
3. Add `VITE_CONTACT_ENDPOINT` under Environment Variables, then Deploy.

### Netlify
1. Push to GitHub.
2. Add a new site from the repository. `netlify.toml` sets the build command and `dist`.
3. Add `VITE_CONTACT_ENDPOINT` in the environment variables and deploy.
Or run `npm run build` and drag `dist/` onto Netlify's manual deploy page
(set the variable in `.env` before building).

## Notes
- Content is rendered in the browser. Title, description and structured data are in `index.html`.
- Fonts load from Google Fonts, with system fonts as fallback.
