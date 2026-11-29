# Wishlist

A clean wishlist with a full-screen "Merry Christmas" landing page. Gifts sit on a product shelf, grouped by category, with filters. It follows the viewer's light or dark mode. Plain HTML, CSS, and JavaScript. There's no build step and no backend.

## Edit your list

Open [`wishlist.js`](wishlist.js) and change the title, subtitle, and items. Each item can have a `name`, `brand`, `category`, `priority` (1–3; 3 marks it "Most wanted"), `note`, `link`, and `image`. Product photos on a white background look best.

## View it

Double-click `index.html` to open it in your browser. It works straight from the file. The landing page leads to the list, which lives in `list.html`.

## Publish it (free) with GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages** in the repo.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute, your list is live at `https://<your-username>.github.io/christmas-list/`.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Landing page: the forest photo, greeting and button |
| `list.html` | The wishlist page |
| `images/forest.jpg` | Landing page photo |
| `styles.css` | Look and feel |
| `app.js` | Filters and cards |
| `wishlist.js` | **Your list** — the only file you need to edit |
