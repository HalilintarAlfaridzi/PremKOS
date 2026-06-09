import React from 'react';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowUp,
  BadgeCheck,
  Bath,
  BedDouble,
  Briefcase,
  Building2,
  BusFront,
  Car,
  Check,
  ChevronDown,
  CirclePlus,
  Clock,
  DoorOpen,
  Droplets,
  Dumbbell,
  Fan,
  Fuel,
  GraduationCap,
  Instagram,
  KeyRound,
  Landmark,
  Linkedin,
  Mail,
  Map as MapIcon,
  Menu,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingCart,
  ShieldCheck,
  Shirt,
  Snowflake,
  Sparkles,
  Tv,
  Utensils,
  WashingMachine,
  Wifi,
  X
} from 'lucide-react';

const phoneNumber = '6281234567890';

const images = {
  bedroom:
    'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=85',
  building:
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
  kitchen:
    'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85',
  studio:
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85'
};

const navItems = [
  { label: 'Fasilitas', section: 'fasilitas', to: { pathname: '/', search: '?section=fasilitas' } },
  { label: 'Katalog Kamar', page: 'catalog', to: '/katalog' },
  { label: 'Lokasi Utama', page: 'location', to: '/lokasi' },
  { label: 'Peraturan', page: 'rules', to: '/peraturan' }
];

const facilities = [
  {
    icon: Bath,
    title: 'Kamar Mandi Dalam',
    text: 'Privasi maksimal dengan shower air panas/dingin dan sanitari premium standar hotel.',
    tone: 'bg-[#dbe7ff] text-[#315ba9]'
  },
  {
    icon: Wifi,
    title: 'High-Speed Wi-Fi',
    text: 'Koneksi internet stabil dan super cepat, ideal untuk WFH atau belajar online.',
    tone: 'bg-[#54eab0] text-[#053d2f]'
  },
  {
    icon: Utensils,
    title: 'Dapur Bersama Lengkap',
    text: 'Area komunal bersih dengan peralatan masak lengkap, kulkas, dan dispenser air.',
    tone: 'bg-[#ffd7d0] text-[#b03b2c]'
  },
  {
    icon: Fan,
    title: 'AC Pendingin & Parkir',
    text: 'Kamar sejuk dengan AC terawat serta area parkir aman dengan pengawasan CCTV 24 jam.',
    tone: 'bg-[#dbe7ff] text-[#315ba9]'
  }
];

const rooms = [
  {
    title: 'Tipe Kamar Premium Exclusive',
    image: images.kitchen,
    label: 'Sisa 2 Kamar Kosong!',
    price: 'Rp 3.500.000',
    features: ['King Bed', 'Work Desk', 'Smart TV']
  },
  {
    title: 'Tipe Kamar Premium Exclusive',
    image: images.bedroom,
    price: 'Rp 3.500.000',
    features: ['King Bed', 'Work Desk', 'Smart TV']
  },
  {
    title: 'Tipe Kamar Premium Exclusive',
    image: images.kitchen,
    price: 'Rp 3.500.000',
    features: ['King Bed', 'Work Desk', 'Smart TV']
  }
];

const locationPoints = [
  ['1 Menit ke Jalan Raya Utama', Car],
  ['3 Menit ke Kampus JayaKarta', Building2],
  ['Dekat Pusat Bisnis Bundaran HI', Dumbbell],
  ['Area Dataran Tinggi Bebas Banjir', Droplets]
];

const locationHighlights = [
  {
    icon: GraduationCap,
    title: 'Kampus JayaKarta',
    text: '3 Menit Jalan Kaki (Seberang Jalan Utama)'
  },
  {
    icon: Landmark,
    title: 'Bundaran HI Area',
    text: '5 Menit Berkendara / Akses Langsung Jalan Raya'
  },
  {
    icon: BusFront,
    title: 'Transportasi Umum',
    text: '2 Menit ke Halte TransJakarta & Stasiun MRT Terdekat'
  },
  {
    icon: BadgeCheck,
    title: 'Aksesibilitas',
    text: 'Bebas Banjir, Mobil Masuk Papasan, Pinggir Jalan Raya Utama'
  }
];

const nearbyMainFacilities = [
  {
    icon: Utensils,
    title: 'Kuliner & Cafe',
    text: '1 Menit Jalan Kaki'
  },
  {
    icon: ShoppingCart,
    title: 'Minimarket & ATM',
    text: '2 Menit Jalan Kaki'
  }
];

const nearbyFacilities = [
  { icon: CirclePlus, title: 'Apotek 24 Jam' },
  { icon: WashingMachine, title: 'Laundry Express' },
  { icon: Dumbbell, title: 'Gym Center' },
  { icon: Fuel, title: 'SPBU Terdekat' }
];

const rules = [
  {
    title: 'Keamanan 24 Jam',
    text: 'Akses gerbang menggunakan smart card. Tamu wajib melapor ke petugas keamanan. Area parkir dan lorong diawasi CCTV penuh.',
    icon: ShieldCheck
  },
  {
    title: 'Kebersihan Area Komunal',
    text: 'Penghuni wajib menjaga kebersihan dapur dan ruang santai setelah penggunaan. Layanan kebersihan kamar tersedia 2x seminggu.',
    icon: Sparkles
  }
];

const rulesPageSections = [
  {
    icon: KeyRound,
    title: 'Kenyamanan Bersama',
    items: [
      {
        title: 'Kebersihan Area',
        text: 'Wajib menjaga kebersihan kamar dan area komunal setelah digunakan.'
      },
      {
        title: 'Jam Tenang (22:00 WIB)',
        text: 'Mohon tidak membuat kegaduhan demi kenyamanan istirahat penghuni lain.'
      },
      {
        title: 'Larangan Membawa Hewan',
        text: 'Demi standar kebersihan, PremKOS adalah lingkungan bebas hewan peliharaan.'
      }
    ]
  },
  {
    icon: ShieldCheck,
    title: 'Keamanan & Tamu',
    items: [
      {
        title: 'CCTV 24 Jam',
        text: 'Seluruh area publik dipantau oleh sistem keamanan kamera aktif 24/7.'
      },
      {
        title: 'Pelaporan Tamu',
        text: 'Tamu wajib melapor dan hanya diperkenankan berada di area publik/lounge.'
      },
      {
        title: 'Digital Card Access',
        text: 'Akses masuk menggunakan kartu digital personal untuk keamanan ekstra.'
      }
    ]
  }
];

const faqItems = [
  {
    question: 'Apakah harga sewa sudah termasuk listrik (PLN)?',
    answer:
      'Harga sewa sudah mencakup fasilitas dasar. Penggunaan listrik mengikuti paket kamar dan akan dijelaskan saat konfirmasi booking.'
  },
  {
    question: 'Bagaimana sistem pembayaran sewa di PremKOS?',
    answer:
      'Pembayaran dilakukan bulanan melalui transfer bank. Calon penghuni bisa mengunci kamar setelah jadwal survey dan konfirmasi ketersediaan.'
  },
  {
    question: 'Apakah boleh membawa perangkat elektronik tambahan?',
    answer:
      'Boleh untuk perangkat pribadi seperti laptop, charger, dan hair dryer. Perangkat berdaya besar perlu dikonfirmasi terlebih dahulu ke pengelola.'
  },
  {
    question: 'Apakah ada biaya deposit di awal sewa?',
    answer:
      'Ada deposit awal sebagai jaminan hunian. Nominal dan ketentuan pengembalian akan diinformasikan transparan sebelum pembayaran.'
  }
];

const catalogFilters = [
  { label: 'Semua Kamar', value: 'all' },
  { label: 'Tipe Kamar Mahasiswa', value: 'mahasiswa' },
  { label: 'Tipe Kamar Karyawan Exclusive', value: 'karyawan' }
];

const catalogRooms = [
  {
    title: 'Kamar Tipe Deluxe A (Kamar Mandi Dalam)',
    category: 'mahasiswa',
    image: images.bedroom,
    status: 'Sisa 1 Kamar',
    statusTone: 'bg-[#c71414]',
    price: 'Rp 2.500.000',
    features: [
      { icon: BedDouble, text: 'Bed: Queen Size' },
      { icon: Snowflake, text: 'AC: 1/2 PK' },
      { icon: Wifi, text: 'Wi-Fi: Unlimited' },
      { icon: Briefcase, text: 'Meja Kerja & Lemari' }
    ]
  },
  {
    title: 'Kamar Tipe Premium B (Extra Luas)',
    category: 'karyawan',
    image: images.kitchen,
    status: 'Tersedia',
    statusTone: 'bg-mint',
    price: 'Rp 3.500.000',
    features: [
      { icon: BedDouble, text: 'Bed: King Size' },
      { icon: Snowflake, text: 'AC: 1 PK' },
      { icon: Wifi, text: 'Wi-Fi: Unlimited' },
      { icon: Building2, text: 'Balkon Pribadi' }
    ]
  },
  {
    title: 'Kamar Tipe Standard Plus',
    category: 'mahasiswa',
    image: images.studio,
    status: 'Tersedia',
    statusTone: 'bg-mint',
    price: 'Rp 2.000.000',
    features: [
      { icon: BedDouble, text: 'Bed: Single Size' },
      { icon: Snowflake, text: 'AC: 1/2 PK' },
      { icon: Wifi, text: 'Wi-Fi: Unlimited' },
      { icon: Shirt, text: 'Lemari Pakaian' }
    ]
  }
];

const footerLinks = [
  {
    title: 'Jelajahi',
    links: [
      ['Fasilitas', { pathname: '/', search: '?section=fasilitas' }],
      ['Katalog Kamar', '/katalog'],
      ['Lokasi Utama', '/lokasi'],
      ['Peraturan Hunian', '/peraturan']
    ]
  },
  {
    title: 'Bantuan',
    links: [
      ['Tanya Ketersediaan', whatsappUrl('Halo PremKOS, saya ingin bertanya tentang ketersediaan kamar.')],
      ['Jadwalkan Survey', whatsappUrl('Halo PremKOS, saya ingin jadwalkan survey kamar.')],
      ['Kebijakan Privasi', '/peraturan'],
      ['Syarat & Ketentuan', '/peraturan']
    ]
  }
];

function whatsappUrl(message) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

function isExternalLink(to) {
  return typeof to === 'string' && /^(https?:|mailto:|tel:)/.test(to);
}

function SmartLink({ to, children, ...props }) {
  if (isExternalLink(to)) {
    return (
      <a href={to} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} {...props}>
      {children}
    </Link>
  );
}

function useRevealAnimations(pageKey) {
  React.useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-animate]'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.16 }
    );

    elements.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min((index % 6) * 70, 350)}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pageKey]);
}

function Header({ currentPage, currentSection }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentSection, currentPage]);

  const isNavActive = (item) =>
    (item.page && currentPage === item.page) ||
    (item.section && currentPage === 'landing' && currentSection === item.section);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link to="/" className="text-xl font-semibold tracking-normal text-ink">
          PremKOS
        </Link>
        <nav className="hidden items-center gap-9 text-sm font-medium text-[#4c535b] md:flex">
          {navItems.map((item) => {
            const isActive = isNavActive(item);

            return (
              <Link
                key={item.label}
                to={item.to}
                className={`border-b-2 py-5 transition hover:text-forest ${
                  isActive ? 'border-forest text-forest' : 'border-transparent'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <a
          href={whatsappUrl('Halo PremKOS, saya ingin bertanya tentang ketersediaan kamar.')}
          target="_blank"
          rel="noreferrer"
          className="button-pop hidden h-9 items-center justify-center rounded-md bg-forest px-4 text-sm font-semibold text-white shadow-soft hover:bg-[#034d3a] sm:inline-flex"
        >
          Hubungi Kami
        </a>
        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          className="mobile-menu-button flex h-10 w-10 items-center justify-center rounded-md border border-line bg-white text-ink shadow-sm md:hidden"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5 animate-menu-icon" /> : <Menu className="h-5 w-5 animate-menu-icon" />}
        </button>
      </div>
      <div
        className={`mobile-menu-panel border-t border-line bg-paper px-4 shadow-soft md:hidden ${
          isMobileMenuOpen ? 'mobile-menu-open' : 'mobile-menu-closed'
        }`}
      >
        <div className="pb-5 pt-3">
          <nav className="space-y-1 text-sm font-semibold text-[#4c535b]" aria-hidden={!isMobileMenuOpen}>
            {navItems.map((item) => {
              const isActive = isNavActive(item);

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex min-h-11 items-center rounded-md px-3 transition ${
                    isActive ? 'bg-[#d8eee7] text-forest' : 'hover:bg-white hover:text-forest'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <a
            href={whatsappUrl('Halo PremKOS, saya ingin bertanya tentang ketersediaan kamar.')}
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="button-pop mt-4 inline-flex h-11 w-full items-center justify-center rounded-md bg-forest px-4 text-sm font-bold text-white shadow-soft hover:bg-[#034d3a]"
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:min-h-[680px] lg:grid-cols-[1fr_0.95fr] lg:gap-12 lg:py-20">
      <div className="max-w-2xl" data-animate="slide-right">
        <span className="inline-flex rounded-full bg-[#dfe8ff] px-3 py-1 text-[11px] font-bold uppercase tracking-normal text-[#375d9d]">
          Lokasi Strategis & Eksklusif
        </span>
        <h1 className="mt-6 max-w-xl text-[34px] font-extrabold leading-[1.08] tracking-normal text-ink sm:mt-7 sm:text-5xl lg:text-[58px]">
          Kos Eksklusif Pinggir Jalan Raya, Samping Kampus JayaKarta
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8">
          Nikmati kemudahan akses tiada tara dengan hunian premium kami. Selangkah dari keramaian, namun tetap tenang dan nyaman untuk istirahat Anda. Dekat dengan akses transportasi utama menuju Bundaran HI.
        </p>
        <a
          href={whatsappUrl('Halo PremKOS, saya ingin tanya ketersediaan kamar.')}
          target="_blank"
          rel="noreferrer"
          className="button-pop mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-mint px-5 text-sm font-bold text-white shadow-soft hover:bg-[#0ab273] sm:mt-8 sm:w-auto"
        >
          <MessageCircle className="h-4 w-4" />
          Tanya Ketersediaan Kamar (WhatsApp)
        </a>
      </div>

      <div className="grid h-[340px] grid-cols-[1.05fr_1fr] gap-3 sm:h-[540px] sm:gap-5 lg:h-[600px]" data-animate="slide-left">
        <div
          className="hero-image rounded-lg shadow-soft"
          style={{ backgroundImage: `url(${images.bedroom})` }}
          role="img"
          aria-label="Kamar tidur kos premium dengan pencahayaan hangat"
        />
        <div className="grid gap-4 sm:gap-5">
          <div
            className="hero-image rounded-lg shadow-soft"
            style={{ backgroundImage: `url(${images.building})` }}
            role="img"
            aria-label="Fasad hunian kos modern"
          />
          <div
            className="hero-image rounded-lg shadow-soft"
            style={{ backgroundImage: `url(${images.kitchen})` }}
            role="img"
            aria-label="Dapur bersama modern"
          />
        </div>
      </div>
    </section>
  );
}

function Facilities() {
  return (
    <section id="fasilitas" className="bg-[#f4f3f0] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mx-auto max-w-3xl text-center" data-animate="scale">
          <h2 className="text-2xl font-bold tracking-normal text-ink sm:text-3xl">Fasilitas Premium Untuk Kenyamanan Anda</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Kami menyediakan standar hunian tingkat tinggi dengan fasilitas komprehensif yang dirancang khusus untuk profesional dan mahasiswa urban.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map(({ icon: Icon, title, text, tone }) => (
            <article key={title} className="interactive-card rounded-lg border border-line bg-white p-5 shadow-sm sm:p-6" data-animate="rise">
              <div className={`mb-8 flex h-12 w-12 items-center justify-center rounded-md ${tone}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-ink">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoomFeature({ children }) {
  const iconMap = {
    'King Bed': BedDouble,
    'Work Desk': DoorOpen,
    'Smart TV': Tv
  };
  const Icon = iconMap[children] || Check;

  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#66707a]">
      <Icon className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

function Rooms() {
  return (
    <section id="kamar" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <h2 className="text-center text-2xl font-bold tracking-normal text-ink sm:text-3xl">Pilihan Kamar Tersedia</h2>
        <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-3 md:gap-7">
          {rooms.map((room, index) => (
            <article key={`${room.title}-${index}`} className="interactive-card overflow-hidden rounded-lg border border-line bg-white shadow-card" data-animate="rise">
              <div className="relative aspect-[1.58/1] overflow-hidden">
                <img src={room.image} alt={room.title} className="h-full w-full object-cover" />
                {room.label && (
                  <span className="absolute right-3 top-3 rounded-sm bg-[#ec1111] px-2 py-1 text-[11px] font-bold text-white">
                    {room.label}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="min-h-[48px] text-xl font-semibold leading-6 text-ink">{room.title}</h3>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {room.features.map((feature) => (
                    <RoomFeature key={feature}>{feature}</RoomFeature>
                  ))}
                </div>
                <div className="my-8 h-px bg-line" />
                <p className="text-lg font-bold text-ink">
                  {room.price} <span className="text-sm font-medium text-muted">/ Bulan</span>
                </p>
                <a
                  href={whatsappUrl(`Halo PremKOS, saya tertarik dengan ${room.title}. Apakah masih tersedia?`)}
                  target="_blank"
                  rel="noreferrer"
                  className="button-pop mt-5 inline-flex h-10 w-full items-center justify-center rounded-md bg-mint text-sm font-bold text-white hover:bg-[#0ab273]"
                >
                  Cek via WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CatalogPage() {
  const [activeFilter, setActiveFilter] = React.useState('all');
  useRevealAnimations(activeFilter);

  const filteredRooms =
    activeFilter === 'all' ? catalogRooms : catalogRooms.filter((room) => room.category === activeFilter);

  return (
    <section id="katalog" className="scroll-mt-20 py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-2xl" data-animate="slide-right">
          <h1 className="text-3xl font-medium leading-tight tracking-normal text-ink sm:text-5xl">
            Pilihan Kamar & Tarif PremKOS
          </h1>
          <p className="mt-5 text-sm leading-7 text-[#4d535a] sm:mt-6 sm:text-base sm:leading-8">
            Pilih tipe kamar yang sesuai dengan kebutuhan dan budget Anda. Harga transparan tanpa biaya tersembunyi. Nikmati pengalaman co-living premium dengan fasilitas lengkap.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 sm:mt-16" data-animate="rise">
          {catalogFilters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.value)}
                className={`button-pop min-h-12 w-full rounded-lg border px-5 py-3 text-sm font-bold sm:w-auto sm:px-6 ${
                  isActive
                    ? 'border-forest bg-forest text-white shadow-soft'
                    : 'border-line bg-white text-[#4d535a] hover:border-forest hover:text-forest'
                }`}
              >
                [ {filter.label} ]
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-3 lg:gap-7">
          {filteredRooms.map((room) => (
            <article key={room.title} className="interactive-card flex overflow-hidden rounded-lg border border-line bg-white shadow-card" data-animate="rise">
              <div className="flex w-full flex-col">
                <div className="relative aspect-[1.52/1] overflow-hidden">
                  <img src={room.image} alt={room.title} className="h-full w-full object-cover" />
                  <span
                    className={`absolute left-5 top-5 rounded-md px-3 py-2 text-xs font-extrabold uppercase tracking-normal text-white ${room.statusTone}`}
                  >
                    [ {room.status} ]
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <h2 className="text-xl font-bold leading-tight tracking-normal text-ink sm:min-h-[64px] sm:text-2xl">
                    {room.title}
                  </h2>
                  <p className="mt-4 text-xl font-extrabold text-forest sm:text-2xl">
                    {room.price} <span className="text-sm font-medium text-[#4d535a] sm:text-base">/ Bulan</span>
                  </p>

                  <div className="mt-6 space-y-4 sm:mt-7">
                    {room.features.map(({ icon: Icon, text }) => (
                      <div key={text} className="flex items-center gap-3 text-sm text-[#4d535a] sm:text-base">
                        <Icon className="h-5 w-5 shrink-0 text-[#91a0ad]" />
                        <span>{text}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={whatsappUrl(`Halo PremKOS, saya ingin booking ${room.title}. Apakah masih tersedia?`)}
                    target="_blank"
                    rel="noreferrer"
                    className="button-pop mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-mint px-4 py-3 text-sm font-bold text-white hover:bg-[#0ab273] sm:mt-9 sm:min-h-14 sm:text-base"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Booking Kamar Ini via WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationPage() {
  const [mapZoom, setMapZoom] = React.useState(15);
  const mapsQuery = 'PremKOS dekat Kampus JayaKarta Jakarta';
  const directionUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`;
  const mapScale = 1 + (mapZoom - 15) * 0.08;

  const updateZoom = (direction) => {
    setMapZoom((currentZoom) => Math.min(18, Math.max(12, currentZoom + direction)));
  };

  return (
    <section id="lokasi" className="scroll-mt-20">
      <div className="border-b border-line bg-[#f7f8fa] px-4 py-14 text-center sm:px-8 sm:py-20" data-animate="scale">
        <h1 className="text-3xl font-bold leading-tight tracking-normal text-ink sm:text-5xl">
          Lokasi Emas, Akses Tanpa Batas
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#4d535a] sm:text-base sm:leading-8">
          Terletak di pinggir jalan raya utama, tanpa masuk gang sempit. Selangkah ke kampus dan pusat bisnis Jakarta.
        </p>
      </div>

      <div className="bg-[#f6f4f1] px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-12">
          <div className="space-y-4 sm:space-y-6">
            {locationHighlights.map(({ icon: Icon, title, text }) => (
              <article key={title} className="interactive-card flex gap-4 rounded-lg border border-[#d8d5cf] bg-white p-5 shadow-sm sm:gap-5 sm:p-6" data-animate="rise">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#ddfff1] text-forest sm:h-14 sm:w-14">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-ink sm:text-lg">{title}</h2>
                  <p className="mt-1 text-sm leading-6 text-[#4d535a] sm:text-base sm:leading-7">{text}</p>
                </div>
              </article>
            ))}
          </div>

          <div>
            <div className="relative min-h-[300px] overflow-hidden rounded-lg border border-[#d8d5cf] bg-[#86a7a7] shadow-card sm:min-h-[390px]" data-animate="slide-left">
              <div className="absolute inset-y-0 left-[23%] right-[23%] overflow-hidden bg-[#e8e1d7]">
                <div
                  className="location-map-canvas absolute inset-0 origin-center transition-transform duration-300"
                  style={{ transform: `scale(${mapScale})` }}
                  role="img"
                  aria-label="Ilustrasi peta area PremKOS"
                >
                  <span className="absolute right-0 top-0 h-full w-[22%] bg-[#9fc9c8]" />
                  <span className="absolute left-[8%] top-[-10%] h-[125%] w-6 rotate-[12deg] rounded-full bg-white/70 shadow-sm" />
                  <span className="absolute left-[37%] top-[-10%] h-[125%] w-4 rotate-[-6deg] rounded-full bg-white/65 shadow-sm" />
                  <span className="absolute left-[58%] top-[-8%] h-[120%] w-3 rotate-[18deg] rounded-full bg-white/55 shadow-sm" />
                  <span className="absolute left-[-6%] top-[24%] h-4 w-[115%] rotate-[-9deg] rounded-full bg-white/65 shadow-sm" />
                  <span className="absolute left-[-8%] top-[47%] h-3 w-[116%] rotate-[7deg] rounded-full bg-white/55 shadow-sm" />
                  <span className="absolute left-[8%] top-[68%] h-4 w-[84%] rotate-[-4deg] rounded-full bg-white/60 shadow-sm" />
                  <span className="absolute left-[10%] top-[7%] h-10 w-14 rounded-full bg-[#9fc9c8]/70" />
                  <span className="absolute bottom-[12%] right-[8%] h-9 w-14 rotate-[-16deg] rounded-full bg-[#d8c79a]/80" />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-[23%] bg-forest/35" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-[23%] bg-forest/35" />
              <div className="absolute left-4 top-4 overflow-hidden rounded-md bg-white shadow-soft">
                <button
                  type="button"
                  aria-label="Perbesar peta"
                  onClick={() => updateZoom(1)}
                  className="flex h-10 w-10 items-center justify-center border-b border-line text-2xl text-[#4d535a] hover:bg-[#f4f3f0]"
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label="Perkecil peta"
                  onClick={() => updateZoom(-1)}
                  className="flex h-10 w-10 items-center justify-center text-2xl text-[#4d535a] hover:bg-[#f4f3f0]"
                >
                  -
                </button>
              </div>
              <div className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                <MapPin className="pin-pulse h-16 w-16 fill-forest text-forest drop-shadow" />
              </div>
              <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-md bg-white px-3 py-2 text-xs font-bold text-ink shadow-soft sm:px-4 sm:text-sm">
                <span className="h-3 w-3 rounded-full bg-forest" />
                Lokasi PremKOS
              </div>
            </div>

            <a
              href={directionUrl}
              target="_blank"
              rel="noreferrer"
              className="button-pop mt-5 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-forest px-4 py-3 text-sm font-bold text-white shadow-soft hover:bg-[#034d3a] sm:mt-6 sm:min-h-14 sm:text-base"
            >
              <MapIcon className="h-5 w-5" />
              Buka di Google Maps (Petunjuk Arah)
            </a>
          </div>
        </div>
      </div>

      <div className="bg-[#f4f3f0] px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold tracking-normal text-ink sm:text-3xl">Fasilitas Sekitar</h2>
          <div className="mt-8 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-6">
            {nearbyMainFacilities.map(({ icon: Icon, title, text }) => (
              <article key={title} className="interactive-card rounded-lg border border-[#d8d5cf] bg-white p-6 shadow-sm sm:p-10" data-animate="rise">
                <Icon className="h-8 w-8 text-forest sm:h-9 sm:w-9" />
                <h3 className="mt-6 text-xl font-bold text-ink sm:mt-8 sm:text-2xl">{title}</h3>
                <p className="mt-2 text-base text-[#4d535a]">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {nearbyFacilities.map(({ icon: Icon, title }) => (
              <article key={title} className="interactive-card flex min-h-[100px] flex-col items-center justify-center rounded-lg border border-[#d8d5cf] bg-white p-5 text-center shadow-sm" data-animate="rise">
                <Icon className="h-5 w-5 text-forest" />
                <h3 className="mt-3 text-base font-medium text-ink">{title}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="lokasi" className="bg-[#f4f3f0] py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-9 px-4 sm:px-8 lg:grid-cols-[0.75fr_1.35fr] lg:items-center lg:gap-12">
        <div>
          <h2 className="text-2xl font-bold tracking-normal text-ink sm:text-3xl">Lokasi Sangat Strategis</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted">
            Mobilitas Anda adalah prioritas kami. Berada di jantung area strategis yang memudahkan akses ke berbagai fasilitas publik penting.
          </p>
          <div className="mt-8 space-y-4 sm:mt-9 sm:space-y-5">
            {locationPoints.map(([text, Icon]) => (
              <div key={text} className="flex items-center gap-4 text-sm font-medium text-ink">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d8eee7] text-forest">
                  <Icon className="h-4 w-4" />
                </span>
                {text}
              </div>
            ))}
          </div>
        </div>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Kampus%20JayaKarta"
          target="_blank"
          rel="noreferrer"
          className="map-grid group flex min-h-[260px] items-center justify-center rounded-lg border border-line shadow-card transition hover:border-forest sm:min-h-[340px]"
          aria-label="Buka peta area JayaKarta di Google Maps"
        >
          <div className="text-center text-sm font-medium text-muted">
            <MapPin className="mx-auto mb-3 h-11 w-11 text-forest transition group-hover:scale-105" />
            Peta Interaktif Area JayaKarta
          </div>
        </a>
      </div>
    </section>
  );
}

function Rules() {
  return (
    <section id="peraturan" className="px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl rounded-lg bg-black px-5 py-12 text-white shadow-card sm:px-10 sm:py-16 lg:px-24">
        <div className="mx-auto max-w-2xl text-center" data-animate="scale">
          <ShieldCheck className="mx-auto h-10 w-10 text-mint" />
          <h2 className="mt-6 text-2xl font-bold tracking-normal sm:text-3xl">Standar Kenyamanan Bersama</h2>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Kami menerapkan standar ketat untuk memastikan lingkungan yang aman, bersih, dan kondusif bagi seluruh penghuni.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:mt-12 md:grid-cols-2">
          {rules.map(({ title, text, icon: Icon }) => (
            <article key={title} className="interactive-card rounded-lg border border-white/10 bg-white/[0.06] p-6" data-animate="rise">
              <h3 className="flex items-center gap-2 text-base font-bold text-mint">
                <Icon className="h-5 w-5" />
                {title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/80">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RulesFaqPage() {
  const [openQuestion, setOpenQuestion] = React.useState(null);

  const toggleQuestion = (question) => {
    setOpenQuestion((currentQuestion) => (currentQuestion === question ? null : question));
  };

  return (
    <section id="peraturan" className="scroll-mt-20 px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center" data-animate="scale">
          <h1 className="text-3xl font-extrabold leading-tight tracking-normal text-ink sm:text-5xl">
            Aturan Hunian & Pertanyaan Umum
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#4d535a] sm:mt-6 sm:text-base sm:leading-8">
            Komitmen kami adalah menjaga kenyamanan, keamanan, dan ketenangan seluruh penghuni PremKOS.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:mt-20 lg:grid-cols-2 lg:gap-7">
          {rulesPageSections.map(({ icon: Icon, title, items }) => (
            <article key={title} className="interactive-card rounded-lg border border-[#d8d5cf] bg-white p-5 shadow-sm sm:p-10" data-animate="rise">
              <h2 className="flex items-center gap-3 text-xl font-bold tracking-normal text-ink sm:gap-4 sm:text-2xl">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#ddfff1] text-forest sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
                {title}
              </h2>
              <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
                {items.map((item) => (
                  <div key={item.title} className="flex gap-4 sm:gap-5">
                    <Check className="mt-1 h-5 w-5 shrink-0 rounded-full bg-forest p-1 text-white" />
                    <div>
                      <h3 className="text-base font-bold text-ink">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-[#4d535a]">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-3xl sm:mt-28">
          <h2 className="text-center text-2xl font-extrabold tracking-normal text-ink sm:text-3xl">FAQ (Tanya Jawab)</h2>
          <div className="mt-8 space-y-4 sm:mt-12">
            {faqItems.map((item) => {
              const isOpen = openQuestion === item.question;

              return (
                <article key={item.question} className="interactive-card overflow-hidden rounded-lg border border-[#d8d5cf] bg-white shadow-sm" data-animate="rise">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleQuestion(item.question)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-sm font-bold text-ink transition hover:bg-[#f7f6f3] sm:px-8"
                  >
                    <span>{item.question}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-[#4d535a] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="border-t border-line px-5 pb-6 pt-4 text-sm leading-7 text-[#4d535a] sm:px-8">
                      {item.answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-lg bg-[#111c2f] px-5 py-14 text-center text-white shadow-card sm:mt-20 sm:px-10 sm:py-20" data-animate="scale">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-normal sm:text-3xl">Punya Pertanyaan Lain?</h2>
            <p className="mt-5 text-sm leading-7 text-[#9aa9bb] sm:mt-8 sm:text-base sm:leading-8">
              Tim operasional kami siap membantu menjawab segala kebutuhan informasi Anda mengenai hunian PremKOS.
            </p>
            <a
              href={whatsappUrl('Halo PremKOS, saya punya pertanyaan tentang aturan hunian dan FAQ.')}
              target="_blank"
              rel="noreferrer"
              className="button-pop mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-forest px-6 py-3 text-sm font-bold text-white hover:bg-[#034d3a] sm:mt-10 sm:w-auto sm:px-8"
            >
              Tanyakan Langsung ke Pengelola
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ currentPage }) {
  const topTarget =
    currentPage === 'catalog'
      ? '/katalog'
      : currentPage === 'location'
        ? '/lokasi'
        : currentPage === 'rules'
          ? '/peraturan'
          : '/';
  const contactItems = [
    {
      icon: MapPin,
      title: 'Alamat',
      text: 'Jl. Raya Utama No. 123, Dekat Kampus JayaKarta',
      href: 'https://www.google.com/maps/search/?api=1&query=Kampus%20JayaKarta'
    },
    {
      icon: Phone,
      title: 'WhatsApp',
      text: '+62 812-3456-7890',
      href: whatsappUrl('Halo PremKOS, saya ingin bertanya tentang kamar.')
    },
    {
      icon: Mail,
      title: 'Email',
      text: 'halo@premkos.com',
      href: 'mailto:halo@premkos.com'
    },
    {
      icon: Clock,
      title: 'Jam Layanan',
      text: 'Setiap hari, 08.00-21.00',
      href: topTarget
    }
  ];

  const socialLinks = [
    ['Instagram', Instagram, '/'],
    ['LinkedIn', Linkedin, '/'],
    ['WhatsApp', MessageCircle, whatsappUrl('Halo PremKOS, saya ingin konsultasi hunian.')]
  ];

  return (
    <footer className="bg-[#0b1724] px-4 pt-12 text-[#b8c7d6] sm:px-8 sm:pt-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-7 border-b border-white/10 pb-10 sm:gap-8 sm:pb-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center" data-animate="scale">
          <div>
            <span className="inline-flex rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-xs font-bold uppercase tracking-normal text-mint">
              Survey Kamar Bisa Hari Ini
            </span>
            <h2 className="mt-5 max-w-2xl text-2xl font-bold leading-tight text-white sm:text-4xl">
              Siap pindah ke hunian yang lebih tenang, aman, dan dekat kampus?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#91a2b4]">
              Tim PremKOS siap membantu cek unit kosong, simulasi biaya, dan jadwal kunjungan langsung lewat WhatsApp.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <a
              href={whatsappUrl('Halo PremKOS, saya ingin cek ketersediaan kamar dan jadwal survey.')}
              target="_blank"
              rel="noreferrer"
              className="button-pop inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-mint px-5 py-3 text-sm font-bold text-white hover:bg-[#0ab273] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Cek Kamar via WhatsApp
            </a>
            <Link
              to="/katalog"
              className="button-pop inline-flex min-h-12 w-full items-center justify-center rounded-md border border-white/20 px-5 py-3 text-sm font-bold text-white hover:border-mint hover:text-mint sm:w-auto"
            >
              Lihat Katalog
            </Link>
          </div>
        </div>

        <div className="grid gap-9 py-10 sm:gap-10 sm:py-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.8fr_1.15fr]" data-animate="rise">
          <div>
            <Link to="/" className="inline-flex items-center text-2xl font-bold text-white">
              PremKOS
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#91a2b4]">
              Co-living premium untuk profesional dan mahasiswa urban yang membutuhkan akses cepat, fasilitas lengkap, dan standar kenyamanan harian.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(([label, Icon, href]) => (
                <SmartLink
                  key={label}
                  to={href}
                  target={isExternalLink(href) ? '_blank' : undefined}
                  rel={isExternalLink(href) ? 'noreferrer' : undefined}
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-white transition hover:border-mint hover:bg-mint hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </SmartLink>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-bold text-white">{group.title}</h3>
              <div className="mt-5 space-y-3">
                {group.links.map(([label, href]) => (
                  <SmartLink
                    key={label}
                    to={href}
                    target={isExternalLink(href) ? '_blank' : undefined}
                    rel={isExternalLink(href) ? 'noreferrer' : undefined}
                    className="block text-sm transition hover:text-mint"
                  >
                    {label}
                  </SmartLink>
                ))}
              </div>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-bold text-white">Kontak & Lokasi</h3>
            <div className="mt-5 space-y-4">
              {contactItems.map(({ icon: Icon, title, text, href }) => (
                <SmartLink
                  key={title}
                  to={href}
                  target={isExternalLink(href) ? '_blank' : undefined}
                  rel={isExternalLink(href) ? 'noreferrer' : undefined}
                  className="flex gap-3 text-sm transition hover:text-white"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/[0.06] text-mint">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{title}</span>
                    <span className="mt-1 block leading-6 text-[#91a2b4]">{text}</span>
                  </span>
                </SmartLink>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs leading-6 text-[#8292a5] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2024 PremKOS. Premium Co-living Experience.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span>Kenyamanan premium di lokasi strategis</span>
            <Link to={topTarget} className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-mint">
              Kembali ke atas
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.06] text-mint" aria-hidden="true">
                <ArrowUp className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function getPageFromPathname(pathname) {
  if (pathname === '/katalog') {
    return 'catalog';
  }

  if (pathname === '/lokasi') {
    return 'location';
  }

  if (pathname === '/peraturan') {
    return 'rules';
  }

  return 'landing';
}

function LandingPage() {
  return (
    <>
      <Hero />
      <Facilities />
      <Rooms />
      <Location />
      <Rules />
    </>
  );
}

function AppShell() {
  const location = useLocation();
  const currentPage = getPageFromPathname(location.pathname);
  const currentSection = new URLSearchParams(location.search).get('section');

  useRevealAnimations(`${location.pathname}${location.search}`);

  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = prefersReducedMotion ? 'auto' : 'smooth';

    window.requestAnimationFrame(() => {
      if (location.pathname === '/' && currentSection) {
        document.getElementById(currentSection)?.scrollIntoView({ behavior, block: 'start' });
        return;
      }

      window.scrollTo({ top: 0, behavior });
    });
  }, [location.pathname, location.search, currentSection]);

  return (
    <div className="min-h-screen bg-paper">
      <Header currentPage={currentPage} currentSection={currentSection} />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/katalog" element={<CatalogPage />} />
          <Route path="/lokasi" element={<LocationPage />} />
          <Route path="/peraturan" element={<RulesFaqPage />} />
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </main>
      <Footer currentPage={currentPage} />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
