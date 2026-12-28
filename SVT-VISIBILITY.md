# SVT Visibility Engine — Phase 1

This project adds three English landing pages for commercial route searches,
with distinct self-canonicals, internal links, verified existing price and
vehicle capacity, and pre-filled WhatsApp messages. The message includes its
landing-page source so the owner can attribute incoming inquiries manually.
No booking is confirmed or payment collected automatically.

## After merging
- Verify the Netlify production deploy. The sitemap must list all four public
  pages, each must return HTTP 200, and the IndexNow key file must be live.
- Run **SVT Visibility Engine** in GitHub Actions (Run workflow, main) once.
  The scheduled workflow then checks the live production site daily. It sends
  changed/new URLs once their content is accessible; removed URLs are sent if
  they return 404/410. The key is intentionally public under the IndexNow protocol.
- IndexNow is a notification, not an indexing or ranking guarantee; Google
  still uses Search Console/sitemap. Import the verified property into Bing
  Webmaster Tools and monitor crawler/indexing results.
- GitHub cache retains the last accepted fingerprints; if the cache is evicted,
  the next successful run will resubmit the small current sitemap.
- No paid API, no secrets, no production writes by the scheduled workflow.
  The workflow runs only on the repository default branch once merged/enabled.

## Measurement
- Search Console: impressions, clicks, CTR and position by country/query/page.
- Incoming WhatsApp messages include "Source: website / ..." for manual attribution.
- The landing links expose data-svt-event and data-svt-source attributes for
  future consent-aware GA4/GTM event tracking. No analytics tag is installed,
  no analytics data is transmitted by this phase, and clicks are not bookings.
- For GA4 configuration, disable automatic outbound-click measurement before
  tracking WhatsApp links because existing booking links can include visitor
  contact information. Never transmit WhatsApp message content or personal
  booking details to analytics. Collect explicit consent as appropriate and
  record only a custom event and safe route/source identifier.
- Count inquiries and confirmed reservations separately from click events.

## Verify before publication
The existing website advertises Viña del Mar but its form lists only the
Santiago/Valparaíso directions; confirm service scope/pricing before adding
routes. Existing /review has a placeholder PayPal link and /confirmed has
outdated information; these are not linked by the new pages and are excluded
from indexing, but must not be treated as working checkout. Existing reviews
should be retained only if authentic and permitted to publish.
