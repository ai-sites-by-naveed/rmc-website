# RMC website

Open [index.html](index.html) directly to preview the site. All assets are local. The five generated HTML pages, `styles/main.css`, `scripts/main.js`, `.nojekyll` and the public assets are enough to run it on static hosting.

## What shaped the redesign

- The two voice notes asked for a short list of services, detail on selection, then equipment and previous clients. Each name now opens a linkable service page. The same list appears in the header. Both on-site photos appear with the relevant work, and the eight brochures can be opened, enlarged and saved.
- [Resco Pakistan](https://resco.com.pk/services/fire-alarm-systems/) separates project proposals and service requests. The RMC directory describes both installations and repairs, including restoration of failed fire alarm and hydrant systems. A quote link carries the service or equipment selection to the enquiry form.
- [SGS Pakistan](https://www.sgs.com/en-pk/services/health-safety-and-environment-management-hse-for-construction) explains the work covered by a service and gives local contact information. Each RMC service explains the work in short steps, then tells a customer which site details will help the team respond.
- [Nielsen Norman Group’s B2B research](https://www.nngroup.com/articles/b2b-trust-from-b2c/) describes the information buyers need before speaking with sales. The site makes the scope, brands, named clients and brochures available before asking for any personal details.
- [Nielsen Norman Group’s contact study](https://www.nngroup.com/articles/contact-us-pages/) supports giving customers a choice of channels. Visitors can call, email or use WhatsApp. The form prepares a draft in their chosen app. RMC receives it only when the visitor sends it.

## Content and assets

The 21 December service document supplies the nine service categories, the equipment catalogue and client names. The four brochure pairs cover alarms, hydrants, FM-200 and effluent treatment. The suppression service covers both foam and FM-200. The former example case studies have been replaced with the brochure and field photo library at the same URL. Old case links point to their related services.

The contact file supplies four phone numbers, two email addresses, the Islamabad location and the social links. WhatsApp uses the number that sent the contact details. The Karachi address uses Suite M-0 from the brochures. Earlier project documentation listed M-1. The founding year comes from the previous company profile. The fire alarm brand spelling follows the [Context Plus website](https://contextplus.co.uk/about-2/).

Client logos are local copies from [Unilever](https://www.unilever.com/news/press-and-media/media-assets/), [Aisha Steel](https://www.aishasteel.com/wp-content/uploads/2022/08/aisha-logo.png), [EBM](https://www.ebm.com.pk/assets/new-theme/images/ebm-logo.png), [Avery Dennison](https://www.averydennison.com/content/dam/avery_dennison/corporate-new/global/english/site-identity/AD_H1_Logo_Red_RGB.png), [Lucky Core Industries](https://www.luckycore.com/storage/settings/March2024/y667kHAw5PU51pbXyiNw.png), [PharmEvo](https://pharmevo.biz/wp-content/uploads/2024/07/Pharmevo-logo-for-web.png), [Pharmatec](https://pharmatec.com/wp-content/themes/digilogies/cusfiles/logo-header-F9ZZ8K5-e1621208866942.png) and [ATCO Laboratories Pakistan](https://atcolab.com/wp-content/uploads/2018/12/Atco-LOGO-1.png). ATCO Pharma was interpreted as the Pakistani company. Kim’s, Vets Pharma and Syntax appear as text because the supplied names did not identify unambiguous logos.

The site uses locally hosted Manrope and Inter fonts, with their licences in `assets/fonts/`. The logo follows the horizontal RMC lockup on the brochures. The two photographs in [About Us](about.html) are the original supplied site photos.

## Editing

1. Update service and contact data in [site/content.mjs](site/content.mjs). Shared templates and the client list are in [site/build.mjs](site/build.mjs). The line icons are in [site/icons.mjs](site/icons.mjs).
2. Run `node site/build.mjs` from the project root after editing the templates, CSS or browser JavaScript. Commit the refreshed HTML files alongside the changes. The generator versions the stylesheet and script URLs by content so returning visitors fetch the matching files.
3. Keep the private RMC Data folder outside the published files. Sharing the deployment ZIP keeps recordings, original messages, project files and test captures private.

The [previous design](previous/index.html) is a comparison copy of commit `ab45274` with its own styles and scripts. Its historical contact information and simulated enquiry form remain intact. The comparison pages ask search engines to skip indexing them.

## Generated image record

The built-in image generator produced two illustrative images for the homepage. The project gallery uses only RMC material.

### [Fire protection banner](assets/photos/fire-protection.webp) and [smaller version](assets/photos/fire-protection-sm.webp)

Use case: photorealistic-natural. Create one exceptionally polished industrial editorial photograph in ultra wide panoramic 2.8:1 landscape, edge to edge (about 2688 x 960), for a fire protection engineering website. Only the photograph. Right third: a professional Pakistani fire safety engineer, early forties, short dark beard, wearing an immaculate white hardhat, clear protective glasses, vivid safety orange high-visibility vest with wide silver reflective stripes over a navy work shirt. Candid medium shot viewed in three quarter rear profile from just behind his shoulder. He stands facing to the RIGHT inspecting the pressure gauge of an industrial fire pump installation, one hand holding a rugged dark tablet at chest level. See a natural side profile, looking at equipment, not the viewer. Frame him between 61 and 80 percent across the image, his entire helmet clearly inside with breathing space above. The extreme right foreground has beautifully lit cherry-red, heavy painted steel riser pipes, metal joints, bolts, valve and white-faced pressure gauge in sharp focus. Mid-ground industrial fire pump room with rows of red pipes receding toward left in soft focus, realistic strong perspective, dark moody blue graphite steel structure, a few fine white light strips overhead, bright natural industrial window lighting from upper right on the helmet and vest. The LEFT HALF of the photo is quiet and much darker deep navy, soft out-of-focus hint of real fire pipes and shadowy industrial space for copy placement later. A single continuous scene. Premium advertising cinematography, deep ink shadows, strong contrast, tactile detail, natural cool color grade with glowing reds and orange, realistic documentary photography shot on Sony Venice 50mm, detailed and lifelike. No writing or branding anywhere, no logo, no text overlay, no border, no layout, no graphics, no flames or smoke, no other people, no artificial CGI.

### [Equipment illustration](assets/photos/equipment.webp)

Use case: product-mockup. One premium photorealistic editorial product photograph for a fire safety supplies catalogue, 4:3 horizontal full frame. A compact, thoughtfully arranged collection of real fire protection equipment on a pale cool silver-gray studio surface set against a seamless light gray-blue background. One standing red fire extinguisher with black handle and hose and a small gauge, beside a tightly rolled flat off-white woven fire hose with metal coupling and an upright cast red landing valve with a red handwheel and gleaming brass outlet, with one white circular smoke detector lying flat in front and two small brass red glass bulb sprinkler heads. Physically credible scale, precise industrial engineering details, true-to-life materials, polished commercial product photography. Front-facing, slight down angle, strong soft directional light from upper left, composed shadows cast right. Hero group centered, a little space around the edges, all objects in frame. No text, no company logos or written labels, no people, no graphics, no collage.
