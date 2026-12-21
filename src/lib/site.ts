export const BRAND = 'DiligenceDesk';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const NAV = [
  { label: 'Product', items: [
    { href: '/product', label: 'Overview' }, { href: '/analyst', label: 'Analyst' }, { href: '/grid', label: 'Grid' },
    { href: '/integrations', label: 'Sources' }, { href: '/platform', label: 'Platform' }, { href: '/pricing', label: 'Pricing' } ] },
  { label: 'Solutions', items: [
    { href: '/investing', label: 'Investing' }, { href: '/investment-banking', label: 'Banking' },
    { href: '/legal', label: 'Legal' }, { href: '/corporate-finance-strategy', label: 'Corporate' } ] },
  { label: 'Customers', href: '/customers' },
  { label: 'Security', href: '/security' },
  { label: 'Company', items: [
    { href: '/about', label: 'About' }, { href: '/careers', label: 'Careers' }, { href: '/blog', label: 'Blog' }, { href: '/resources', label: 'Resources' }, { href: '/contact', label: 'Contact' } ] },
] as const;
export const FOOT = [
  { h: 'Product', l: [['Overview','/product'],['Analyst','/analyst'],['Grid','/grid'],['Sources','/integrations'],['Security','/security'],['Platform','/platform'],['Pricing','/pricing']] },
  { h: 'Solutions', l: [['Investing','/investing'],['Banking','/investment-banking'],['Legal','/legal'],['Corporate','/corporate-finance-strategy']] },
  { h: 'Company', l: [['About','/about'],['Careers','/careers'],['Blog','/blog'],['Customers','/customers'],['More Resources','/resources']] },
  { h: 'Policies', l: [['Privacy','/privacy'],['Data Processing','/dpa'],['Fair Use','/fair-use'],['Terms of Service','/terms-of-service']] },
  { h: 'Account', l: [['Get started','/signup'],['Sign in','/login'],['Forgot password','/forgot-password']] },
  { h: 'Contact', l: [['Contact us','/contact'],['Partner with us','/partnerships']] },
] as const;
