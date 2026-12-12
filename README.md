# A Step Above Child Care

A mobile-first website for **A Step Above Child Care** in Somerset, Massachusetts. It is plain HTML, CSS, and JavaScript. There is no build step. Open `index.html` in a browser, or upload the folder to Netlify, Cloudflare Pages, or Vercel.

## Edit the center's details in one file

Open [`js/site-config.js`](js/site-config.js). Each setting that still needs the owner's final info is marked `EDIT`.

| What | Where in `js/site-config.js` |
| --- | --- |
| Live website address | `siteUrl` (leave `""` until a domain is connected) |
| Phone | `phone` and `phoneTel` |
| Email | `email`, then set `emailIsPlaceholder` to `false` |
| Hours | `hours.lines` (and optional `hours.schema` for Google) |
| Facebook | `social.facebook` |
| Instagram | `social.instagram` |
| Tour calendar | `booking.calendarUrl` |
| Form delivery | `forms.formspreeUrl` |
| Photos | `photos` |

Save the file and refresh. Phone numbers, the email line, hours, social icons, and the tour scheduler all read from this file.

The published email is **astepabovechildcare26@gmail.com**. Until hours are confirmed, the site says **Contact us for current hours.** Until Facebook and Instagram URLs are pasted in, the icons stay visible and say the link is coming soon.

Classroom photos and Alexa Leite's portrait are in `assets/images/`. The PLAY photo is `assets/images/outside-play-area.jpg`. To swap that picture, replace the file or change `photos.outsidePhoto` in `js/site-config.js`.

### Schedule a Tour

- Leave `booking.calendarUrl` empty to use the built-in tour request form (preferred day, time window, child's age and program, parent name, phone, and email).
- Paste one Calendly, Cal.com, or Google Calendar appointment URL to show that calendar in the Schedule a Tour window. The request form stays available as **Or send a tour request**.

The Schedule a Tour button is in the header, the home hero, the enrollment steps, and the sticky bar on phones.

### Contact and tour forms

Both forms validate in the browser and then try to deliver:

1. If `forms.formspreeUrl` is set, the form is sent to Formspree.
2. Otherwise, after the site is deployed on **Netlify**, `data-netlify="true"` delivers it to Netlify Forms (check the Netlify Forms tab).
3. If you are only previewing the files, the form still confirms on screen and asks the parent to call **(774) 319-4756**.

### Photos

Classroom photos are not on the site yet. Slots say **Photo coming soon**. To add one:

1. Put the image in `assets/images/` (JPG, PNG, or WebP).
2. Set the matching path in `photos` inside `js/site-config.js`.

Suggested filenames:

- `assets/images/director.jpg`
- `assets/images/infant-classroom.jpg`
- `assets/images/toddler-classroom.jpg`
- `assets/images/preschool-classroom.jpg`
- `assets/images/play-area.jpg`
- `assets/images/reading-corner.jpg`
- `assets/images/arrival.jpg`

The director biography is the paragraph under **Biography coming soon** on `about.html`. A comment in that file marks the spot.

The official logo is the vector files `assets/images/logo-dark.svg` (light backgrounds) and `assets/images/logo-light.svg` (the hero and footer). Illustrations live in `assets/illustrations/`.

## What is already filled in

These facts are written into the pages. Change them in both the HTML and `js/site-config.js` if the center ever updates them.

- **Name:** A Step Above Child Care (A Step Above Child Care LLC, licensed as A Step Above Childcare)
- **Address:** 161 Wilbur Avenue, Somerset, MA 02725
- **Phone:** (774) 319-4756
- **License:** Massachusetts EEC provider #P-272874, Southeast & Cape region, capacity 39
- **Programs:** Infant (birth–15 months), Toddler (15–33 months), Preschool / Pre-K (33 months–kindergarten)
- **Vouchers:** Massachusetts state childcare vouchers and PACE
- **Tuition on the site:** Call for rates

Do not add made-up parent reviews or star ratings. The home page lists the licensed facts above instead.

## Preview on your computer

Any of these work:

- Double-click `index.html`
- Or, in this folder, run `python3 -m http.server 8080` and open `http://localhost:8080`

Scripts are classic JavaScript, not ES modules, so the pages work from the file system.

## Publish

Upload the whole folder. Do not run a build.

- **Netlify:** drag the folder onto Netlify Drop, or connect the Git repository with the included `netlify.toml`. Publish directory is the site root. Forms are detected automatically.
- **Cloudflare Pages:** framework preset "None", build command empty, output directory `.` (or `/`). Add a Formspree URL in `js/site-config.js` if you want the forms to deliver there. Cloudflare does not run Netlify Forms.
- **Vercel:** framework "Other", no build command. Same Formspree note as Cloudflare.

The contact page embeds a Google Map for 161 Wilbur Avenue. That map loads from Google when someone opens the page.

When the real domain is ready:

1. Set `siteUrl` in `js/site-config.js` (for example `https://your-domain.example`).
2. Replace `https://example.com` in `sitemap.xml`.
3. Uncomment and update the Sitemap line in `robots.txt`.

`example.com` in the sitemap is only a placeholder. It is not the center's website.

## Pages

- `index.html` — Home
- `about.html` — About, licensing, director spot, photo slots
- `programs.html` — Infant, Toddler, Preschool / Pre-K
- `enrollment.html` — Steps, call-for-rates, vouchers, questions
- `contact.html` — Form, phone, hours, map, social links
