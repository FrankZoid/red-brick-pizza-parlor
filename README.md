# Red Brick Pizza Parlor Sample Website Assets

This ZIP contains a simplified sample asset set for a fictitious pizza parlor website build. It is designed to reflect what a small restaurant client may realistically provide for a low-cost website project.

## Restaurant

**Red Brick Pizza Parlor**  
Neighborhood pizza parlor serving hand-tossed pies, pasta, subs, salads, and family-style Italian favorites.

## Folder Structure

```text
copy/
  about-parking-specials.md
  website-copy.md

data/
  business-info.json
  online-presence-links.json
  ordering-reservations.json

images/
  README.md

logo/
  red-brick-pizza-logo.jpg

menu/
  red-brick-pizza-sample-menu.pdf

prompts/
  nano-banana-logo-prompt.md
  nano-banana-photo-prompts.md
```

## Included Assets

### Essential Information

Business name, description, address, phone number, email address, hours, and holiday note are stored in `data/business-info.json` and repeated in website-ready form in `copy/website-copy.md`.

### Menu

The menu is supplied as a PDF file:

`menu/red-brick-pizza-sample-menu.pdf`

This matches the expected real-world workflow where a small restaurant client provides a PDF menu instead of structured editable menu data.

### Logo

One simple logo file is included:

`logo/red-brick-pizza-logo.jpg`

No separate brand colors or brand guide are included. The assumption is that the client has a basic logo but no formal brand system.

### Photos

No sample photo files are included. Use the prompts in `prompts/nano-banana-photo-prompts.md` to create the 8 required website photos, then save the finished JPGs in the `images` folder using the filenames listed in the prompt file.

### Online Presence Links

Included:

- Google Maps listing URL
- Instagram handle

Excluded:

- Yelp profile URL
- TripAdvisor profile URL
- Facebook page URL

See `data/online-presence-links.json`.

### Ordering & Reservations

No reservation system link and no online ordering link are included for this sample set. See `data/ordering-reservations.json`.

The website should use calls to action such as:

- View Menu
- Call Now
- Get Directions

### Nice-to-Have Copy

About copy, parking notes, and sample specials are included in:

`copy/about-parking-specials.md`

## Suggested Website Sections

1. Hero with restaurant name, short description, and main CTAs
2. Menu section with a View Menu button linking to the PDF
3. Photo/gallery section after Nano Banana images are generated
4. About section
5. Specials section
6. Hours and location section
7. Footer with phone, email, Google Maps link, and Instagram handle

## Notes for Testing

This package intentionally avoids extra assets that a small business may not have, including formal brand colors, logo variations, CSS files, and social media profile links that were not selected for this sample.
