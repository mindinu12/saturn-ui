export interface NavItem {
  label: string;
  hasDropdown?: boolean;
  href: string;
  dropdownItems?: { title: string; desc: string; icon?: string }[];
}

export interface FeatureBadge {
  id: string;
  icon: 'credit' | 'card' | 'soc2';
  text: string;
}
