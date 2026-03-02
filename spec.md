# Specification

## Summary
**Goal:** Add Google AdSense Auto Ads script to the site's `<head>` and ensure the `ads.txt` file is correctly in place.

**Planned changes:**
- Add the Google AdSense Auto Ads script tag (`ca-pub-4690146773524104`) exactly once inside the `<head>` of `frontend/index.html`, avoiding any duplicate insertions.
- Ensure `frontend/public/ads.txt` exists and contains exactly: `google.com, pub-4690146773524104, DIRECT, f08c47fec0942fa0`.

**User-visible outcome:** The site will serve Google AdSense Auto Ads and be properly verified via `ads.txt`, enabling ad monetization without any changes to page content or layout.
