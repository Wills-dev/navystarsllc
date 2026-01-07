export type PageType = "/" | "/about" | "/services" | "/contact";

export interface NavItemsType {
  page: PageType;
  label: string;
}
