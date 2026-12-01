import roomsData from "./rooms.json";

export interface HotelInfo {
  name: string;
  shortName: string;
  tagline: string;
  taglineEn: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  whatsappNumber: string;
  whatsappDisplay: string;
  phoneDisplay: string;
  rating: number;
  reviewCount: number;
  totalRooms: number;
  checkInWindow: string;
  checkOutWindow: string;
  syariahPolicy: string;
  syariahPolicyEn: string;
}

export interface RoomType {
  id: string;
  name: string;
  subtitle: string;
  subtitleEn: string;
  description: string;
  pricePerNight: number;
  otaPricePerNight: number;
  maxAdults: number;
  maxChildren: number;
  bedType: string;
  roomSize: string;
  availableUnits: number;
  image: string;
  badge: string;
  facilities: string[];
}

export const hotelInfo: HotelInfo = roomsData.hotelInfo;
export const rooms: RoomType[] = roomsData.rooms;

export const directBookingBenefits = [
  {
    title: "Harga Terbaik Tanpa Biaya Admin",
    titleEn: "Best Direct Rate Guaranteed",
    description:
      "Tarif resmi langsung dari hotel tanpa biaya layanan atau komisi aplikasi pihak ketiga.",
    icon: "badge-percent",
  },
  {
    title: "Konfirmasi Cepat ke Resepsionis",
    titleEn: "Instant Receptionist Confirmation",
    description:
      "Pesanan langsung terhubung dengan resepsionis Hotel Tubalong Syariah via WhatsApp.",
    icon: "message-check",
  },
  {
    title: "Gratis Sarapan Diantar ke Kamar",
    titleEn: "Complimentary In-Room Breakfast",
    description:
      "Nikmati sarapan halal hangat setiap pagi yang diantar langsung ke kamar Anda tanpa biaya tambahan.",
    icon: "coffee",
  },
  {
    title: "Fleksibilitas Permintaan Kamar",
    titleEn: "Flexible Room Preferences",
    description:
      "Bebas mengajukan permintaan khusus seperti kamar lantai bawah, aksesibel disabilitas, atau perkiraan jam tiba.",
    icon: "sliders",
  },
];

export const hotelFacilities = [
  {
    name: "Free WiFi Cepat",
    nameEn: "Complimentary High-Speed WiFi",
    detail: "Tersedia di seluruh area kamar dan lobi",
  },
  {
    name: "AC & Hot Shower",
    nameEn: "Air Conditioning & Hot Water",
    detail: "Suhu ruangan sejuk dan kamar mandi air hangat bersih",
  },
  {
    name: "Free Sarapan ke Kamar",
    nameEn: "Free In-Room Breakfast",
    detail: "Menu sarapan halal diantar langsung setiap pagi",
  },
  {
    name: "Parkir Gratis & Aman",
    nameEn: "Free Private Parking",
    detail: "Area parkir luas untuk mobil dan motor tamu",
  },
  {
    name: "Aksesibel Disabilitas",
    nameEn: "Wheelchair & Disability Accessible",
    detail: "Tersedia kamar & toilet ramah disabilitas di lantai dasar",
  },
  {
    name: "Staf Ramah & Responsif",
    nameEn: "Warm Syariah Hospitality",
    detail: "Pelayanan 24 jam yang sigap membantu kebutuhan tamu",
  },
];

export const nearbyLandmarks = [
  {
    name: "Alun-Alun Kota Taliwang",
    distance: "~630 m",
    travelTime: "2 menit berkendara / 7 menit jalan kaki",
    category: "Pusat Kota",
  },
  {
    name: "Masjid Agung Darussalam Taliwang",
    distance: "~1,2 km",
    travelTime: "4 menit berkendara",
    category: "Ibadah & Ikon KSB",
  },
  {
    name: "Terminal Taliwang",
    distance: "~1,3 km",
    travelTime: "5 menit berkendara",
    category: "Transportasi",
  },
  {
    name: "Pantai Kertasari",
    distance: "~9,5 km",
    travelTime: "18 menit berkendara",
    category: "Wisata Bahari",
  },
];

export const guestReviews = [
  {
    author: "Hendra Wijaya",
    origin: "Tamu Bisnis • Mataram",
    rating: 5,
    quote:
      "Kamarnya bersih, wangi, dan tenang untuk istirahat setelah perjalanan dinas. Sarapan pagi diantar langsung ke kamar tepat waktu. Lokasinya di Jl. Sudirman sangat strategis.",
    tag: "Kebersihan & Lokasi",
  },
  {
    author: "Siti Rahmawati",
    origin: "Tamu Keluarga • Sumbawa",
    rating: 4,
    quote:
      "Senang menginap di sini karena konsep syariahnya terjaga, cocok untuk keluarga. Staf resepsionis sangat ramah dan membantu ketika kami butuh kamar di lantai bawah untuk orang tua.",
    tag: "Pelayanan Ramah",
  },
  {
    author: "Fajar Pratama",
    origin: "Traveler • Makassar",
    rating: 4,
    quote:
      "Harga sangat terjangkau untuk fasilitas selengkap ini: AC dingin, air panas lancar, WiFi kencang, dan parkir luas. Dekat sekali ke Alun-Alun Taliwang dan Masjid Agung.",
    tag: "Best Value",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
