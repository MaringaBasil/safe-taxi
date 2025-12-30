export interface Child {
  id: string;
  name: string;
  photo?: string;
  nfcId?: string;
  status: 'waiting' | 'onboard' | 'dropped' | 'absent';
  pickupTime?: Date;
  dropoffTime?: Date;
  parentId: string;
  stopOrder: number;
  address: string;
  landmark?: string;
}

export interface Run {
  id: string;
  driverId: string;
  date: Date;
  status: 'pending' | 'active' | 'completed';
  type: 'morning' | 'afternoon';
  childrenOnboard: number;
  totalChildren: number;
  startTime?: Date;
  endTime?: Date;
}

export interface Payment {
  id: string;
  parentId: string;
  childId: string;
  amount: number;
  month: string;
  status: 'paid' | 'pending' | 'overdue';
  paidDate?: Date;
  method?: string;
}

export interface Document {
  id: string;
  type: 'pdp' | 'vehicle_license' | 'insurance' | 'police_clearance';
  expiryDate: Date;
  status: 'valid' | 'expiring_soon' | 'expired';
  documentUrl?: string;
}

export interface Parent {
  id: string;
  name: string;
  phone: string;
  whatsapp: string;
  children: string[]; // Child IDs
}

