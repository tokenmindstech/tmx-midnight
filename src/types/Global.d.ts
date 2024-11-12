// Global.d.ts for global type declaration

export {};

declare global {
  type NavItem = {
    title: string;
    url?: string;
    items?: NavItem[];
  };
}
