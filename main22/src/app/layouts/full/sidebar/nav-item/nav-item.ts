export interface NavItem {
  displayName?: string;
  disabled?: boolean;
  external?: boolean;
  chip?: boolean;
  iconName?: string;
  navCap?: string;
  chipContent?: string;
  chipClass?: string;
  route?: string;
  children?: NavItem[];
}
