// app/_component/landing.types.ts
export interface NavLinkItem {
    label: string;
    href: string;
    hasMenu?: boolean;
  }
  
  export interface AiTabItem {
    id: string;
    title: string;
    description: string;
    badge: string;
    command: string;
    status: string;
  }
  
  export interface KanbanCardItem {
    id: string;
    key: string;
    title: string;
    column: "todo" | "design" | "dev" | "done";
    owner: string;
    agent?: string;
  }
  
  export interface CapabilityItem {
    id: string;
    title: string;
    description: string;
    cta: string;
    href: string;
  }
  
  export interface UpdateItem {
    id: string;
    tag: string;
    title: string;
    cta: string;
    toneClass: string;
  }

export interface FooterLinkItem {
    label: string;
    href: string;
  }
  
  export interface FooterColumnGroup {
    id: string;
    title: string;
    items: FooterLinkItem[];
    action?: FooterLinkItem;
  }