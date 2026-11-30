export const site = {
  name: 'Court Marriage Live Service',
  url: 'https://courtmarriage.live',
  primaryPhone: '+923331127830',
  primaryPhoneDisplay: '+92 333 1127830',
  whatsapp: 'https://wa.me/923331127830',
}

export const cityContacts = {
  Karachi: '+92 333 1127830',
  Lahore: '+92 333 1127830',
  Islamabad: '+92 333 1127830',
  Rawalpindi: '+92 333 1127830',
}

// City pages only (owner, 30 Nov 2026): Islamabad and Rawalpindi pages use their own numbers;
// every other listing uses the single site number above.
export const cityPageContacts = {
  ...cityContacts,
  Islamabad: '+92 333 1127836',
  Rawalpindi: '+92 333 1127831',
}

export const cityServices = [
  { name: 'Karachi', href: '/court-marriage-in-karachi/', phone: cityContacts.Karachi },
  { name: 'Lahore', href: '/court-marriage-in-lahore/', phone: cityContacts.Lahore },
  { name: 'Islamabad', href: '/court-marriage-in-islamabad/', phone: cityContacts.Islamabad },
  { name: 'Rawalpindi', href: '/court-marriage-in-karachi-lahore-islamabad-rawalpindi/', phone: cityContacts.Rawalpindi },
  { name: 'Faisalabad', href: '/court-marriage-services-in-faisalabad/', phone: null },
  { name: 'Hyderabad Sindh', href: '/court-marriage-in-hyderabad-sindh/', phone: null },
  { name: 'Multan', href: '/court-marriages-in-multan/', phone: null },
]

export const nikahNamaServices = [
  { name: 'Karachi', href: '/nikah-nama-english-urdu-karachi/', phone: cityContacts.Karachi },
  { name: 'Lahore', href: '/nikah-nama-english-urdu-lahore/', phone: cityContacts.Lahore },
  { name: 'Islamabad', href: '/nikah-nama-english-urdu-islamabad/', phone: cityContacts.Islamabad },
  { name: 'Rawalpindi', href: '/nikah-nama-english-urdu-rawalpindi/', phone: cityContacts.Rawalpindi },
]

export const serviceLinks = {
  onlineNikah: '/online-nikah-has-gained-popularity/',
  foreignNikah: '/online-nikah-for-foreigners/',
  nikahServices: '/nikah-services/',
  nikahKhawan: '/nikah-khawan-services-and-fees/',
  marriageCertificate: '/nadra-marriage-certificate-in-pakistan/',
  nikahNamaKarachi: '/nikah-nama-english-urdu-karachi/',
  nikahNamaLahore: '/nikah-nama-english-urdu-lahore/',
  nikahNamaIslamabad: '/nikah-nama-english-urdu-islamabad/',
  nikahNamaRawalpindi: '/nikah-nama-english-urdu-rawalpindi/',
  about: '/about-us/',
  blogs: '/blogs/',
  contact: '/contact-us/',
}

