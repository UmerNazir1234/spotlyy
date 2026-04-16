export type Icons =
  | "home"
  | "search"
  | "settings"
  | "earn"
  | "list"
  | "discover"
  | "message"
  | "logout"
  | "humburger"
  | "close"
  | "bell"
  | "globe"
  | "filter"
  | "music"
  | "bell-empty"
  | "star"
  | "credit-card"
  | "check"
  | "loading"
  | (string & {});


export interface Language {
  code: string;
  name: string;
  nativeName: string;
  shortCode: string;
  dir?: string;
}

export type RequestCardProps = {
  id:number;
  image?: string;
  name?: string;
  date?: string;
  requestDetails?: string; 
  status?: 'Delivered' | 'Active' | 'InProgress' | 'Refunded' | string;
  occasion?: string;
  mediaType?: string;
  deliveryType?: string;
  amount?: number;
  duration?: string;
  deliveryDate?: string;
  notificationCount?: number;
};

export type RequestsData = {
  deliveredRequests: RequestCardProps[];
  activeRequests: RequestCardProps[];
  inProgressRequests: RequestCardProps[];
  refundedRequests: RequestCardProps[];
  failedRequests: RequestCardProps[];
};
