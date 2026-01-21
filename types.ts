
export enum ServiceType {
  POSTAL = 'postal',
  ATM = 'atm',
  GOVERNMENT = 'gov',
  REAL_ESTATE = 'real_estate'
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  services: ServiceType[];
  hours: string;
  phone: string;
  isClosed?: boolean;
}

export interface SearchFilters {
  query: string;
  services: ServiceType[];
}
