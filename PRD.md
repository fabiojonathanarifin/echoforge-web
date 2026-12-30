# EchoForge Web

EchoForge is a software company founded by Fabio Jonathan Arifin. Its website presents its products, introduces the founder, and directs visitors to product websites, support, and legal policies. EchoForge remains the public brand and domain. Pelagos Hill LLC operates EchoForge.

## Public experience
- The homepage uses near-black surfaces, warm ivory typography, the Flow mark, and fine flowing lines. It leads with "We make software worth keeping", names the company's main products, and links to the featured products.
- Township leads the homepage product gallery with its official day and dusk artwork. Oaktally, Airlophone, ReadersGuild, and Protos follow with app screenshots and recordings. Oarsworn shows a wide coastal gameplay image, and Lumen shows a capture of its desktop audit review screen with sample data.
- Open source appears below featured products. `/open-source` explains each public project and links to its GitHub repository.
- The homepage presents featured products. `/apps` has the full collection, with the remaining products in a compact directory and Kume last.
- `/about` introduces the company and founder with a short factual biography and the supplied dark portrait. Its caption reads "Fabio Jonathan, founder". The portrait starts in black and white, fades into color on hover, and its frame grows gently. Touch and keyboard users can toggle color.
- Flowing lines recur as an animated hero, a wide fading About motif, and a subtle footer signature. Product showcases stay clear.
- `/legal` organizes existing privacy and terms links by product. The legal directory lists the company operator and includes product-specific operator details for Lumen and Township.
- Contact and Get in touch open email addressed to support@echoforge.to.
- Almanack appears in the homepage gallery and among the featured products on `/apps`. Its screenshot shows recent journal entries and follow-up tasks, and the showcase links to `usealmanack.com`, which also hosts its legal policies.

## Motion and accessibility
- Hero lines react to the pointer and scroll. Product captures move at different depths, with staggered entrances and hover/press feedback.
- Reduced motion disables parallax, entrance movement, portrait growth, and video autoplay.
- Product demos autoplay muted at most five times and then hold the last frame. They pause outside the viewport or in background tabs. Playback buttons are omitted.
- The portrait color transition lasts 800ms and frame growth lasts 1100ms. The frame expands by 3% without reflowing the caption.
- Layouts support desktop and mobile with visible Contact navigation, pointer cursors, keyboard focus, a skip link, and matching overscroll background.

## Operations
- Product links lead to their existing destinations. Individual products manage their own pricing and subscriptions.
- Authorized admins retain the Protos promo-code and Aksara tools. API and individual product routes are preserved.
- Railway hosts the website and deploys from `main`.
- `/studio` redirects to `/about`. `/prototype` and `/brand-preview` review links redirect to their corresponding public pages. The retired icon comparison redirects to the homepage.
- Flow is used for the header, favicon, device icons, and social previews. Uploaded media belongs in Cloudflare R2.
