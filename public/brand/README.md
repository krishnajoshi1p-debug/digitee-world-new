# DIGITEE WORLD Original Brand Logo

To display the owner's exact, unmodified logo across the website:

1. Place your original logo file in this folder, for example:
   `public/brand/logo.png` (or `public/brand/logo.svg`)
2. Open `src/lib/site-config.ts` and set:
   `suppliedLogoPath: "/brand/logo.png"`

The `BrandLogo` component renders the supplied file as-is without altering its colors, proportions, or geometry.
