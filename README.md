# Michael's Wishlist

A clean wishlist with a full-screen "Merry Christmas" landing page. Gifts sit on a product shelf, grouped by category, with filters. It follows the viewer's light or dark mode. Plain HTML, CSS, and JavaScript, with no build step and no backend.

Live at **https://mpowell1.github.io/christmas-list/**

## Edit your list

Open [`wishlist.js`](wishlist.js) and change the title, subtitle, and items. Each item can have a `name`, `brand`, `category`, `priority` (1–3; 3 marks it "Most wanted"), `note`, `link`, and `image`. The comments at the top of the file explain every field.

## Publish a change

```sh
./publish.sh "Add a new book"
```

This bumps the version on the page's files (so returning visitors don't see a cached copy), commits everything, and pushes to `main`. GitHub Pages updates the live site about a minute later.

## Preview locally

Double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Landing page: the forest photo, greeting and button |
| `list.html` | The wishlist page |
| `wishlist.js` | **Your list** — the only file you need to edit |
| `app.js` | Filters and cards |
| `styles.css` | Look and feel |
| `images/forest.jpg` | Landing page photo |
| `images/share-merry-christmas.jpg` | Preview image shown when the link is shared |
| `publish.sh` | One-step publish |
