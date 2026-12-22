// Owner rule: every Islamabad page shows the Islamabad office and 0333-1127836 in the hero;
// every Rawalpindi page shows the Rawalpindi office and 0333-1127831. Pages for both cities show both.
// Pages that also name another city keep their own contact details.
export const CITY_OFFICES = {
  Islamabad: { address: 'Laraib Plaza, Karachi Company, G-9 Markaz, Islamabad', display: '0333-1127836', wa: '923331127836' },
  Rawalpindi: { address: 'Al-Hameed Plaza, Marir Hassan Chowk, Rawalpindi', display: '0333-1127831', wa: '923331127831' },
}

export function officeCities(path) {
  const p = String(path || '').toLowerCase()
  if (/karachi|lahore|peshawar|multan|faisalabad|quetta|hyderabad/.test(p)) return []
  return Object.keys(CITY_OFFICES).filter((city) => p.includes(city.toLowerCase()))
}

// The city number for a page about one of the two cities, or null.
export function singleCityOffice(path) {
  const cities = officeCities(path)
  return cities.length === 1 ? CITY_OFFICES[cities[0]] : null
}

export default function CityOfficeHero({ path }) {
  const cities = officeCities(path)
  if (!cities.length) return null
  return (
    <div className="city-office-hero" style={{ margin: '14px 0', padding: '12px 16px', borderLeft: '4px solid #0b7a3e', background: '#f4fbf6', color: '#12302a', lineHeight: 1.5, textAlign: 'start', fontSize: 16 }}>
      {cities.map((city, i) => (
        <div key={city} style={{ marginTop: i ? 12 : 0 }}>
          <p style={{ margin: '0 0 6px', color: '#12302a', fontSize: 16 }}><strong style={{ color: '#12302a' }}>{city} office:</strong> {CITY_OFFICES[city].address}.{i === cities.length - 1 ? ' Visits are by appointment only; please book on WhatsApp first.' : ''}</p>
          <a href={`https://wa.me/${CITY_OFFICES[city].wa}`} target="_blank" rel="noopener" style={{ display: 'inline-block', background: '#0b7a3e', color: '#fff', fontWeight: 600, padding: '10px 18px', borderRadius: 6, textDecoration: 'none' }}>WhatsApp {CITY_OFFICES[city].display}</a>
        </div>
      ))}
    </div>
  )
}
