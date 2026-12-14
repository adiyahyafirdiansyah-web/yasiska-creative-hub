# DESIGN SYSTEM --- Yasiska Creative Hub

## 1. Art direction

**Direction:** Hybrid Editorial × Contemporary Gallery  
**Interaction intensity:** Expressive

Yasiska Creative Hub is a warm, contemporary exhibition space for student
work. Editorial typography and hierarchy give projects context; gallery
composition, format-appropriate presentation, and purposeful interaction give
the work visual priority.

Expressive does not mean crowded. Use scale, contrast, controlled asymmetry,
layering, and motion with a clear relationship to the work or task. Do not add
decoration simply to fill space.

The experience must not resemble a generic school administration site or SaaS
dashboard. Do not copy another brand's identity or layout.

## 2. Visual identity and color

### Core palette

| Token | Hex | Role |
| --- | --- | --- |
| `color-white` | `#FFFFFF` | Main content and artwork surface |
| `color-warm-white` | `#F8F7F4` | Page canvas and alternate surface |
| `color-ink` | `#292929` | Primary text and primary buttons |
| `color-muted` | `#77736F` | Secondary text; maintain readable contrast |
| `color-border` | `#EAE7E2` | Quiet boundaries and dividers |
| `color-orange-light` | `#F4C39E` | Soft ambient glow and small surface accents |
| `color-orange` | `#E99A61` | Main visual accent |
| `color-orange-deep` | `#C9763D` | High-contrast accent and focus indicator |

Keep the established palette. No additional hue is required for this direction.
Create visual variety through semantic surface roles made from these colors:

- **Page canvas:** warm white, with white sections where a clear transition
  supports the page.
- **Raised content:** white with a fine border; use shadow sparingly.
- **Artwork stage / mat:** white or warm white chosen to support the artwork,
  not to impose a uniform image treatment.
- **Soft accent surface:** a limited use of orange-light or a low-opacity warm
  glow. Never make orange a dominant page background.

### Soft Ambient Mosaic

Soft Ambient Mosaic is a reusable visual system for adding quiet depth while
keeping warm white as the primary canvas.

- Use Variant A — Very subtle as the reference intensity: soft orange-peach
  ambient light with sparse square and rectangular mosaic fields at low
  opacity. Stronger prototype variations are not the default system.
- The system is available for reuse across the application, but its use is
  opt-in and contextual. Do not apply it automatically to the body, every
  page, or every section.
- The Homepage hero is the primary ambient application. Explore, Work Detail,
  and Creator Profile may use a lighter treatment in their intro area only
  when the composition supports it.
- Keep artwork stages, artwork grids, filters, forms, and dashboards neutral.
  Do not place the effect over artwork, text, controls, or focus indicators.
- Avoid dense or regular tiling, wallpaper-like repetition, dominant orange
  fields, heavy blur, and decorative motion. Keep the effect static and
  subordinate to the content.
- Mading and pages not yet implemented are outside the current rollout; do
  not infer ambient treatment for them.

Primary buttons remain ink/dark. Avoid low-contrast text on warm surfaces.
Status must not be communicated by color alone.

## 3. Typography

- **Playfair Display:** display and editorial headings, used selectively.
- **Manrope:** body copy, navigation, controls, labels, metadata, and
  dashboards.

Maintain a clear hierarchy between display headings, section headings, body
copy, and metadata. Large type may establish editorial character, but artwork
must remain a primary visual element. Keep supporting text readable; metadata
may be smaller but must not become faint or excessively compressed.

## 4. Spacing and layout system

Use a 4px spacing basis:

`4, 8, 12, 16, 24, 32, 48, 64, 96 px`

### Editorial grid

- Maximum content width: approximately 1440px.
- Desktop page gutters: approximately 64px; reduce proportionally on tablet
  and mobile.
- Use a 12-column desktop grid as a composition guide, not a requirement for
  every section.
- Align type, imagery, captions, and metadata to intentional grid lines.
- Use asymmetry for emphasis: one clear anchor, one secondary element, and
  deliberate negative space. Avoid arbitrary offsets and competing focal
  points.
- The homepage hero remains identity-first and two-column on desktop, with an
  approximate 65:35 text-to-visual relationship.

### Gallery grid

- Explore: three columns on desktop, two on tablet, and one or two on mobile
  only when cards remain readable.
- Use consistent gutters of approximately 20-24px on desktop.
- Card count and loading state should make the grid feel intentional; avoid
  leaving an incomplete row that reads as accidental when practical.
- Gallery grids may use a different rhythm from editorial text sections, but
  must retain clear alignment and consistent card behavior.

### Responsive behavior

- Desktop: use width for purposeful image scale, side-by-side storytelling,
  and controlled asymmetry rather than simply increasing whitespace.
- Tablet: simplify compositions and reduce gutters before shrinking artwork
  or text excessively.
- Mobile: use approximately 20px page padding, a single-column reading order
  by default, and two columns only when images, titles, and controls remain
  comfortable to use.
- Stack or reorder composition only when the reading sequence remains clear.
- Do not hide essential artwork, metadata, or controls behind hover.
- Avoid horizontal overflow at all supported widths and zoom levels.

## 5. Artwork presentation

Artwork is content, not decoration. Its presentation should feel curated while
preserving the artist's intended composition.

The image-stage rules below apply to image assets. Non-image formats require
format-appropriate presentation and must not be forced into an image frame.

### Image frame and background

- Use an **artwork stage** to give the image a clear place in the page.
- Choose white or warm-white matting based on the artwork's edge, palette, and
  contrast.
- Use a thin border or subtle surface separation where it improves definition.
- Avoid repeated frames, heavy shadows, or a permanent blank mat that makes a
  small artwork feel lost.
- A caption may carry title, category, creator, or process context, but should
  not compete with the image.

### Ratio and fitting

- Preserve the source aspect ratio unless the work itself defines a different
  presentation.
- Default to `contain` for posters, illustrations, identity systems, and
  artwork where cropping could remove meaning.
- Use `object-fit: cover` only for photographs or thumbnails where the crop is
  known to be safe. This is a fitting behavior, not the WorkAsset `cover` role.
- Do not stretch, crop aggressively, or standardize unlike artworks solely to
  make a grid uniform.
- A gallery may standardize its outer frame while allowing each artwork to
  retain its own proportions within it.

### Artwork hover and focus

- Hover may subtly lift or emphasize the frame, reveal a useful caption, or
  move a related icon.
- Keep the artwork itself stable by default. Any scale effect must remain
  contained and must not crop meaningful edges.
- Provide equivalent keyboard focus feedback; essential information must not
  depend on hover.
- Touch interactions must remain clear without hover.

## 6. Component direction

### Button

- Primary: ink background with white text.
- Secondary: white surface, fine border, ink text.
- Ghost: minimal surface treatment for low-emphasis actions.
- Expressive feedback may use a short color, border, shadow, or 1px press
  response. Avoid large scale changes or persistent glowing effects.
- Preserve visible focus, sufficient touch target, disabled, and loading
  states.

### Work card

- The work receives stronger visual weight than card chrome. Choose a
  representation appropriate to its asset format; do not require a thumbnail
  image for every work.
- Use the asset with the `cover` role for the Showcase card when one is
  assigned. Asset role and format are separate; the same asset may serve as
  both `cover` and `final` without duplicating its content.
- Show title, field category, format where useful, creator(s), and class if
  available, with legible hierarchy.
- Use an artwork mat only for visual assets; represent image, video, audio,
  document, text, and link assets in a format-appropriate way.
- Hover/focus may emphasize the representation boundary, title, or navigation
  cue.
- Keep card patterns reusable and consistent without forcing unlike formats
  into the same visual treatment.

### Gallery

- The Showcase is a curated selection, not a complete archive or e-commerce
  listing.
- Let image scale, rhythm, and the difference between artworks create
  interest; do not add prices, ratings, or unrelated promotional badges.
- Search, category, sort, empty, and load-more states should remain visually
  distinct and easy to scan.
- Keep filters grouped in a quiet, clearly labeled surface so they support
  discovery without overpowering the gallery.

### Navigation

- Public navigation remains calm and legible, with a clear active or focus
  state.
- Desktop uses a horizontal layout; mobile uses an accessible menu.
- Expressive motion is limited to functional menu feedback and concise
  transitions.

### Metadata

- Treat category, creator, class, date, and process labels as supporting
  editorial information.
- Group related metadata consistently and keep it readable.
- Use muted color and small type selectively; do not let metadata disappear
  against warm-white surfaces.

### Mading card

- Use a clean editorial base with one or two restrained physical-board
  references, such as a paper surface or small tape/pin detail.
- Reuse the chosen accent consistently rather than decorating each card
  differently.
- Do not use a large featured announcement treatment.

### General surfaces

- Card radius: approximately 8-12px.
- Input radius: approximately 8px.
- Modal radius: approximately 16px.
- Buttons may use pill or large-radius shapes where appropriate.
- Borders stay fine and quiet; shadows remain light.
- Do not use glassmorphism.

## 7. Page-specific art direction

### Homepage

- Identity-first hero with an abstract visual inspired by design process:
  grid, planes, typography, fragments, and relationships.
- Preserve the headline **"A space for ideas to take shape."**, Indonesian
  body copy, and **"Explore works"** CTA.
- Desktop hero remains approximately 570-650px tall as a guideline, with the
  established two-column composition.
- Selected Works remains three works selected before entry into the platform.
- Show the seven V1 field categories as an editorial list: Desain Grafis,
  Ilustrasi, Fotografi, Motion, Kemasan, Penulisan, and Penelitian.
- Show up to three latest Mading posts as a preview, following the Mading
  visibility rules once confirmed.
- The abstract visual should have enough scale and contrast to balance the
  typography without becoming a generic decorative hero.
- No plant/scroll ornament animation.

### Explore

- Use the gallery grid and work presentation rules above.
- Field categories are Desain Grafis, Ilustrasi, Fotografi, Motion, Kemasan,
  Penulisan, and Penelitian. A Work may have one to three categories; category
  is separate from representation format.
- The default order remains deterministic and curated. Showcase contains only
  selected Work records that are published.
- Search, filters, sorting, and load-more controls support discovery without
  turning the page into a dashboard or product catalog.

### Work Detail

- Give the primary representation appropriate prominence. A final image is
  dominant only when the work's format is visual; do not require every work to
  have a final artwork image.
- Present assets according to their assigned roles: `final` for final work,
  `process` for process documentation, and `attachment` for supporting
  material. Do not render a shared asset as duplicated content merely because
  it has multiple roles.
- Keep project description concise and attribution to one or more creators
  clear.
- Present multiple assets according to their formats without forcing them
  into one image-gallery pattern.
- Project purpose, concept, challenges, and process documentation should have
  meaningful but balanced visual weight.
- Process documentation is flexible; do not force identical stages or
  layouts onto different project types.
- Related works continue the gallery experience without competing with the
  current artwork.

### Creator Profile

- Present public identity and creative interests as a portfolio introduction,
  not a school biodata form.
- Give profile imagery and published works a meaningful visual role while
  preserving privacy and the specified public fields.
- Show a Creator Profile only while the Creator has at least one published
  Work.
- Present an external portfolio link when provided.
- Do not add filler when a creator has only a small number of public works.

### Mading

- Use a restrained editorial treatment with subtle physical-board accents.
- Content fields, categories, grouping, ordering, and public visibility remain
  OPEN in Fondasi Data V1. Earlier category and feed rules are legacy
  references, not final requirements.

### Admin interface

- Prioritize readability, status, and meaningful actions over gallery
  expressiveness.
- When Admin surfaces are defined, prioritize readable controls and responsive
  layouts over decorative charts.
- The Admin manages Creator, Work, assets, categories, publication/removal,
  and Mading.
- Authentication details are not part of this visual specification.

## 8. Motion system

Interaction intensity is **Expressive**, but motion must communicate state,
focus, continuity, or navigation.

- **Hover:** concise changes to color, border, frame, shadow, or a related
  icon. Artwork remains uncropped.
- **Active:** immediate, restrained pressed feedback; avoid large movement.
- **Transitions:** approximately 160-240ms for controls and small surface
  changes.
- **Artwork emphasis:** approximately 180-280ms for frame or caption
  transitions.
- **Reveal:** approximately 280-450ms only when it helps establish reading
  sequence or bring a meaningful section into view.
- Use a restrained ease-out or similarly natural curve. Avoid springy,
  looping, or ornamental motion.
- Revealed content must remain available without animation and must not be
  hidden from keyboard or assistive technology users.
- Respect `prefers-reduced-motion`: remove nonessential movement and reveal
  effects, shorten transitions, and never rely on animation to communicate
  state.
- No decorative scroll animation, autoplay, parallax, or motion without a
  functional purpose.

## 9. Interaction principles

### May be expressive

- Artwork frames and gallery cards.
- Curated shifts in image scale or composition between sections.
- Primary calls to action and navigation cues.
- Functional opening/closing and reveal of content.
- A restrained Mading paper/tape/pin accent.

### Must remain calm

- Body text, long descriptions, and process documentation.
- Metadata, filters, form controls, and status information.
- Navigation at rest.
- Loading, empty, error, and confirmation states.
- Admin tools and other operational controls.

Expressiveness must not reduce legibility, accessibility, or the prominence
of the student's work. Avoid cyberpunk, neon, tactical/military styling,
glassmorphism, heavy shadows, decorative clutter, and motion that has no
purpose.

## 10. Accessibility and responsive quality

- Use semantic HTML and keyboard-operable controls.
- Provide visible focus states with sufficient contrast.
- Use meaningful alt text for informative artwork and profile images.
- Maintain readable text contrast on white and warm-white.
- Touch targets should be comfortably operable.
- Labels must remain visible and connected to their form controls.
- Do not communicate status only through color or animation.
- Preserve access to content at zoom and larger text sizes.
- Ensure layouts do not overflow horizontally.
- Respect `prefers-reduced-motion`.
