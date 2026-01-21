
import { Branch, ServiceType } from './types';

export const MOCK_BRANCHES: Branch[] = [
  {
    id: '1',
    name: 'مكتب بريد القاهرة الرئيسي',
    address: 'ميدان العتبة، القاهرة',
    lat: 30.0521,
    lng: 31.2441,
    services: [ServiceType.POSTAL, ServiceType.ATM, ServiceType.GOVERNMENT],
    hours: '8:00 AM - 6:00 PM',
    phone: '16789'
  },
  {
    id: '2',
    name: 'مكتب بريد رمسيس',
    address: 'داخل محطة مصر، رمسيس',
    lat: 30.0633,
    lng: 31.2464,
    services: [ServiceType.POSTAL, ServiceType.ATM],
    hours: '8:00 AM - 3:00 PM',
    phone: '16789'
  },
  {
    id: '3',
    name: 'مكتب بريد الزمالك',
    address: '3 شارع شجرة الدر، الزمالك',
    lat: 30.0594,
    lng: 31.2224,
    services: [ServiceType.POSTAL, ServiceType.ATM, ServiceType.REAL_ESTATE],
    hours: '8:00 AM - 3:00 PM',
    phone: '16789',
    isClosed: true
  },
  {
    id: '4',
    name: 'مكتب بريد مدينة نصر الرئيسي',
    address: 'شارع عباس العقاد، مدينة نصر',
    lat: 30.0601,
    lng: 31.3355,
    services: [ServiceType.POSTAL, ServiceType.ATM, ServiceType.GOVERNMENT],
    hours: '8:00 AM - 8:00 PM',
    phone: '16789'
  },
  {
    id: '5',
    name: 'مكتب بريد المعادي',
    address: 'شارع 9، المعادي',
    lat: 29.9602,
    lng: 31.2566,
    services: [ServiceType.POSTAL, ServiceType.ATM],
    hours: '8:00 AM - 3:00 PM',
    phone: '16789'
  },
  {
    id: '6',
    name: 'مكتب بريد مصر الجديدة',
    address: 'شارع الأهرام، الكوربة',
    lat: 30.0911,
    lng: 31.3256,
    services: [ServiceType.POSTAL, ServiceType.ATM, ServiceType.REAL_ESTATE],
    hours: '8:00 AM - 3:00 PM',
    phone: '16789'
  }
];
