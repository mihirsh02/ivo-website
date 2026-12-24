## Technology Stack & Implementation Requirements

### 1. Core technology stack

Use the following stack for the Ivo website. Treat this as the approved technology baseline; do not replace components with heavier alternatives without a genuine technical reason.

| Area | Technology | Purpose |
|---|---|---|
| Website framework | **Astro** | Static-first website, routing, layouts, SEO |
| Interactive UI | **React + TypeScript** | Interactive components only, using Astro Islands |
| Styling | **Tailwind CSS 4** | Responsive design, design tokens, consistent styling |
| Animations | **Motion for React** | Scroll reveals, transitions, gestures, parallax and interactive motion |
| Advanced animation | **GSAP (optional)** | Only for complex cinematic timelines that Motion and CSS cannot handle cleanly |
| Icons | **Lucide React** | Consistent interface icons |
| Documentation | **Astro Content Collections + MDX** | Structured documentation, changelogs and release notes |
| Documentation search | **Pagefind** | Static, client-side search without a backend |
| Image optimization | **Astro Assets + Sharp** | Responsive images, optimized formats and image processing |
| Package manager | **pnpm** | Dependency and package management |
| Browser testing | **Playwright** | Functional, responsive and cross-browser testing |
| Accessibility testing | **axe-core** | Automated accessibility checks |
| Performance testing | **Lighthouse CI** | Performance, accessibility, SEO and best-practice monitoring |
| CI/CD | **GitHub Actions** | Automated validation, builds and deployment |
| Hosting | **GitHub Pages** | Static website hosting |

### 2. Architecture

Use an **Astro-first, static-site architecture**.

- Astro must render the majority of the website as static HTML.
- Use React only for components that genuinely require client-side interaction.
- Implement React components through Astro Islands and hydrate them selectively.
- Keep the homepage, feature pages, privacy pages, ecosystem pages, download pages and documentation primarily static.
- Do not turn the entire website into a React SPA.
- Keep the website independent of the Ivo desktop application's runtime and build process.

Potential interactive React components include:
- Product interface showcases.
- Interactive ecosystem diagrams.
- Feature explorers and filters.
- Advanced navigation and mobile menus.
- Interactive product demonstrations.

Use ordinary HTML, CSS and Astro components wherever possible.

### 3. Animation and visual experience

The website must achieve the previously specified immersive Raycast + Framer-inspired experience without sacrificing performance.

- Use CSS for simple hover effects, transitions and decorative movement.
- Use Motion for React for scroll-linked animations, component transitions, gestures and interactive product demonstrations.
- Use GSAP only when a complex timeline or cinematic sequence genuinely requires it.
- Avoid loading animation libraries on pages or components that do not need them.
- Respect `prefers-reduced-motion`.
- Never make essential information dependent on animation.
- Avoid scroll hijacking, excessive parallax and animations that interfere with navigation.
- Ensure animations remain smooth on lower-powered devices.

### 4. Content, documentation and search

- Keep feature descriptions, product information, documentation, changelogs and release notes in structured content collections.
- Use MDX where formatted technical documentation is needed.
- Use Pagefind to generate a static search index during the build.
- Do not introduce a database or server solely for documentation search.
- Keep product claims and feature availability information in maintainable data files rather than scattering them throughout components.

### 5. Performance and asset requirements

- Prefer static generation and minimal JavaScript.
- Optimize images using Astro Assets and Sharp.
- Use modern image formats and responsive image sizes.
- Lazy-load non-critical images and media.
- Avoid unnecessary video backgrounds, oversized assets and WebGL effects.
- Do not introduce Three.js or another 3D engine unless a specific experience clearly justifies its cost.
- Avoid unnecessary dependencies and duplicate libraries.

Target:
- Lighthouse Performance: 90+
- Accessibility: 95+
- SEO: 95+
- Best Practices: 95+
- Largest Contentful Paint: under 2.5 seconds
- Interaction to Next Paint: under 200 ms
- Cumulative Layout Shift: under 0.1

Treat these as targets to validate, not assumed results.

### 6. Repository and deployment integration

- Keep the existing Ivo repository private.
- Place the website in its designated website directory/branch structure without disturbing the existing Windows application.
- Preserve the existing application source, branches, build process and functionality.
- Use GitHub Actions to install dependencies, run checks, build the website and publish only the generated static output to GitHub Pages.
- Never publish the website source code, private application source, secrets, credentials, internal configuration or development files as part of the deployed site.
- Do not require a separate application backend for the website.
- Keep installer distribution and release management separate from the website build pipeline.
- Do not assume private GitHub Releases assets are publicly downloadable. Verify the actual download mechanism before publishing download links.
- Configure Astro's deployment settings for the actual GitHub Pages repository URL or custom domain, including the correct `site` and `base` values.
- Test direct navigation and page refreshes on nested routes after deployment.

**Hosting policy requirement:** Verify that the intended commercial/product-download use complies with GitHub Pages' current acceptable-use policy. A paid GitHub plan does not automatically exempt a website from that policy.

### 7. Testing and quality gates

Before deployment, GitHub Actions must:

1. Install dependencies using pnpm.
2. Run TypeScript checks.
3. Run linting and formatting checks.
4. Build the Astro website.
5. Run Playwright tests for important user journeys and responsive layouts.
6. Run automated accessibility checks.
7. Run Lighthouse CI against the production build where practical.
8. Stop deployment if critical checks fail.

Test at minimum:
- Desktop and mobile navigation.
- All primary routes and internal links.
- Download links and release metadata.
- Documentation navigation and search.
- Reduced-motion behavior.
- Keyboard navigation and focus states.
- 404 handling.
- Custom-domain and GitHub Pages path behavior.

### 8. Technologies and approaches to avoid

Do not introduce these by default:

- Next.js or a full React SPA.
- Express, Node.js backend servers or other application servers.
- Firebase, Supabase or database services.
- Cloudflare Workers or other hosted backend dependencies.
- Third-party analytics by default.
- Multiple overlapping animation libraries.
- Three.js or heavy WebGL effects throughout the site.
- Large UI component frameworks that duplicate the custom design system.

Only introduce an excluded technology if a clearly identified requirement cannot reasonably be met with the approved stack, and explain the trade-off before changing the architecture.

### Final instruction

Build the Ivo website as a premium, immersive, static-first product experience using the approved stack above. Prioritize visual quality, authentic product presentation, privacy-conscious architecture, accessibility, SEO, performance and maintainability.

Do not compromise the existing Ivo application or expose private source code. Complete the implementation, test it, and deploy the generated website through the approved GitHub Actions workflow. Do not stop for confirmation on routine implementation decisions; pause only for genuine blockers, high-impact ambiguity, destructive actions or required approvals.