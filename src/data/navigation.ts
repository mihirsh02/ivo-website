export interface NavLink {
  label: string;
  href: string;
}

export interface ProductLink extends NavLink {
  text: string;
}

/** The "Products" menu. Ivo Portal is a separate download with its own page. */
export const PRODUCTS: ProductLink[] = [
  { label: 'Ivo', href: '/', text: 'The AI desk for Windows' },
  { label: 'Ivo Portal', href: '/portal', text: 'Calls and chats with friends' },
];

export const NAV_LINKS: NavLink[] = [
  { label: 'Features', href: '/features' },
  { label: 'Ecosystem', href: '/ecosystem' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Docs', href: '/docs' },
  { label: 'Changelog', href: '/changelog' },
];
