export interface NavItem {
  name: string;
  path: string;
  children?: NavItem[];
}

export const navigationItems: NavItem[] = [
  { name: 'Home', path: '/' },
  {
    name: 'Property Management',
    path: '/property-management',
    children: [
      { name: 'Rent Collection', path: '/property-management#rent' },
      { name: 'Possession Assistance', path: '/property-management#possession' },
      { name: 'Keys Management', path: '/property-management#keys' },
      { name: 'Maintenance', path: '/property-management#maintenance' },
      { name: 'Tenancy Management', path: '/property-management#tenancy' },
      { name: 'Marketing', path: '/property-management#marketing' },
    ]
  },
  { name: 'Serviced Apartments', path: '/serviced-apartments' },
  { name: 'Elderly Care', path: '/elderly-care' },
  { name: 'Investments & Insurance', path: '/investments' },
  { name: 'Legal & Documentation', path: '/legal' },
  { name: 'Additional Services', path: '/services' },
  { name: 'About Us', path: '/about' },
];
