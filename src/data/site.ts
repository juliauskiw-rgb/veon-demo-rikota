// All texts and facts come from veon/client.json (fact ids in comments). Nothing is invented.
export type CityId = "lviv" | "waw";

export const FUTURE = "Розділ у розробці";

export const telegram = { href: "https://t.me/rikotaclinicbot", label: "@rikotaclinicbot" }; // company.contacts.messengers
export const email = { href: "mailto:clinic@rikota.com.ua", label: "clinic@rikota.com.ua" }; // company.contacts.emails
export const hours = "Пн–Сб 09:00–20:00"; // company.contacts.hours, W-F005
export const license = "Ліцензія МОЗ України №2099 від 15.11.2018"; // W-F024

export const socials = [ // socials[] with status confirmed only
  { name: "Instagram", href: "https://www.instagram.com/rikota_clinic/" },
  { name: "Facebook", href: "https://www.facebook.com/RIKOTAdental/" },
  { name: "Telegram", href: "https://t.me/rikotaclinicbot" },
];

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export interface Clinic { street: string; note?: string; map: string; full: string; postal?: string; locality: string }
export interface City { id: CityId; name: string; nameTo: string; count: string; phone: string; tel: string; tz: string; clinics: Clinic[] }

// company.contacts.phones, company.contacts.addresses, W-F023
export const cities: City[] = [
  {
    id: "lviv", name: "Львів", nameTo: "у Львів", count: "4 клініки", phone: "+38 093 143 24 59", tel: "tel:+380931432459", tz: "Europe/Kyiv",
    clinics: [
      { street: "вул. Шевченка, 17", full: "Львів, вул. Шевченка, 17", locality: "Львів", map: map("Львів, вул. Шевченка, 17") },
      { street: "вул. Смаль-Стоцького, 13", full: "Львів, вул. Смаль-Стоцького, 13", locality: "Львів", map: map("Львів, вул. Смаль-Стоцького, 13") },
      { street: "вул. Стрийська, 45ж", note: "біля ТЦ «FABRIK»", full: "Львів, вул. Стрийська, 45ж", locality: "Львів", map: map("Львів, вул. Стрийська, 45ж") },
      { street: "вул. Замарстинівська, 55-В", note: "ЖК «Avalon»", full: "Львів, вул. Замарстинівська, 55-В", locality: "Львів", map: map("Львів, вул. Замарстинівська, 55-В") },
    ],
  },
  {
    id: "waw", name: "Варшава", nameTo: "у Варшаву", count: "3 клініки", phone: "+48 22 230 49 99", tel: "tel:+48222304999", tz: "Europe/Warsaw",
    clinics: [
      { street: "ul. Stefana Okrzei 12", full: "Warszawa, ul. Stefana Okrzei 12", locality: "Warszawa", map: map("Warszawa, ul. Stefana Okrzei 12") },
      { street: "al. Solidarności 163", postal: "00-140", full: "Warszawa, al. Solidarności 163, 00-140", locality: "Warszawa", map: map("Warszawa, al. Solidarności 163, 00-140") },
      { street: "ul. Cybernetyki 9", postal: "02-677", full: "Warszawa, ul. Cybernetyki 9, 02-677", locality: "Warszawa", map: map("Warszawa, ul. Cybernetyki 9, 02-677") },
    ],
  },
];

export const nav = [
  { href: "#napriamy", label: "Напрями" },
  { href: "#likari", label: "Лікарі" },
  { href: "#tsiny", label: "Ціни" },
  { href: "#klinyky", label: "Клініки" },
  { href: "#zapys", label: "Контакти" },
];

// W-F026, W-F011, company.products_services
export const otherServices = ["Відбілювання Fläsh", "Брекети й елайнери", "Професійна гігієна", "Діагностика 3D", "Гнатологія", "Видалення зубів мудрості"];

// W-F025
export const specialties = ["Ортопеди", "Хірурги-імплантологи", "Ортодонти", "Терапевти", "Ендодонтисти", "Пародонтологи", "Гігієністи", "Дитячі стоматологи", "Анестезіологи"];

// content/client-images/doctors/manifest.tsv, d1..d8 in this order
export const doctors = [
  { file: "d1", name: "Мар’ян Цісінський", role: "ортопед-гнатолог" },
  { file: "d2", name: "Андрій Ушаков", role: "лікар-стоматолог-ортодонт" },
  { file: "d3", name: "Соломія Струк", role: "пародонтолог, стоматолог-гігієніст" },
  { file: "d4", name: "Дмитро Кульгов", role: "хірург-імплантолог" },
  { file: "d5", name: "Сергій Козленко", role: "стоматолог-ортопед" },
  { file: "d6", name: "Вікторія Коваль", role: "дитячий стоматолог" },
  { file: "d7", name: "Максим Брегін", role: "хірург-імплантолог, стоматолог-ортопед, пародонтолог" },
  { file: "d8", name: "Олексій Огурцов", role: "лікар-стоматолог-ортодонт" },
];

// W-F033 (prices page «Ціни з 01.09.2026»)
export const prices = [
  { value: "890", prefix: "", name: "Check up усмішки" },
  { value: "3 250", prefix: "від", name: "Професійна гігієна KaVo PROPHYflex®" },
  { value: "17 500", prefix: "", name: "Пакет відбілювання Fläsh® «все включено»" },
];
