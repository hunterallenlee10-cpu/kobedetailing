# Launch day: turning search on

The site runs in demo mode until this list is done. Demo mode tells every search engine to stay away.

## 1. Clear every DRAFT
- [ ] Ask Kobe about each open item. This lists them:

```bash
grep -rn "DRAFT\|TODO: swap" app components lib
```

- [ ] Fix the fact, then delete the DRAFT comment. A live build stops while any are left. That guard stays on.

## 2. Flip the switch in Vercel
- [ ] Set `NEXT_PUBLIC_SITE_MODE` to `live`
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real address, starting with `https://` and with no slash at the end
- [ ] Redeploy

## 3. Check it worked
- [ ] The page source says `index, follow`
- [ ] The response no longer has an `X-Robots-Tag` header
- [ ] `/robots.txt` names the sitemap
- [ ] `/sitemap.xml` lists all four pages on the real address
- [ ] `/llms.txt` opens
- [ ] Text the link to yourself. The preview image and title show up

## 4. Tell the search engines
- [ ] Google Search Console: add the domain, submit `/sitemap.xml`, request indexing for all four pages
- [ ] Bing Webmaster Tools: the same

## 5. Google Business Profile
- [ ] Put the site in the empty website slot. Link to `/`
- [ ] Rename the profile from "Kobe's Detailing Services" to match "Kobe's Details"
- [ ] Fix the 24-hour setting. It is almost certainly a default

## 6. Same name and phone everywhere
"Kobe's Details" and (757) 753-1090, written the same way on:
- [ ] Google
- [ ] Apple Business
- [ ] Bing Places
- [ ] Yelp
- [ ] Every social bio

## 7. Retire the preview
- [ ] Redirect the old preview address to the real one, or take it down

---

The site is technically complete. Ranking from here depends mostly on the Google profile, reviews, links and listings.
