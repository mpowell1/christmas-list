# Michael's Wishlist

A clean wishlist with a full-screen "Merry Christmas" landing page. Gifts sit on a product shelf, grouped by category, with filters. It follows the viewer's light or dark mode. Plain HTML, CSS, and JavaScript, with no build step.

Live at **https://mpowell1.github.io/christmas-list/**

## Edit your list

Open [`wishlist.js`](wishlist.js) and change the title, subtitle, and items. Each item can have a `name`, `brand`, `category`, `priority` (1–3; 3 marks it "Most wanted"), `note`, `link`, and `image`. The comments at the top of the file explain every field.

## Publish a change

```sh
./publish.sh "Add a new book"
```

This bumps the version on the page's files (so returning visitors don't see a cached copy), commits everything, and pushes to `main`. GitHub Pages updates the live site about a minute later.

## "Got it" marks

Gift-givers can mark what they're buying so nobody doubles up. It's hidden by default: nothing shows unless a visitor taps **Buying a gift? See what's taken**, so the list's owner never sees spoilers. Claims are saved in a free Supabase database.

To switch it on:

1. Create a free account at [supabase.com](https://supabase.com) and a new project (any name and region).
2. In the project, open **SQL Editor → New query**, paste all of [`supabase-setup.sql`](supabase-setup.sql), and click **Run**.
3. Open **Project Settings → API** (or **Connect**) and copy the **Project URL** and the **anon public** key.
4. Paste them into `claims` at the top of `wishlist.js`, then publish.

The anon key is designed to be public. The database rules only allow reading which gifts are taken, claiming a free one, and undoing your own claim.

Marks follow each item's name, so renaming an item clears its mark. Free Supabase projects pause after a week with no visits; open the dashboard to wake one up.

## Preview locally

Double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Landing page: the forest photo, greeting and button |
| `list.html` | The wishlist page |
| `wishlist.js` | **Your list**, and the settings for "Got it" marks |
| `app.js` | Filters, cards and "Got it" marks |
| `styles.css` | Look and feel |
| `images/forest.jpg` | Landing page photo |
| `images/share.jpg` | Preview image shown when the link is shared |
| `publish.sh` | One-step publish |
| `supabase-setup.sql` | Database setup for "Got it" marks |
