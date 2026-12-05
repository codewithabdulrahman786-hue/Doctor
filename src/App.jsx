import { useState } from 'react'
import Admin from './components/Admin/Admin'
import Book from './components/Booking/Book'
import Doc from './components/Docter/Doc'
import Nav from './components/Header/Nav'
import { assets, doctors as starterDoctors, specialityData } from './assets/assets_frontend/assets'

const currentYear = new Date().getFullYear()

const App = () => {
  const [page, setPage] = useState('home')
  const [speciality, setSpeciality] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [doctors, setDoctors] = useState(() => [...starterDoctors])

  const navigate = (nextPage) => {
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const startBooking = (doctor) => {
    setSelectedDoctor(doctor)
    navigate('booking')
  }

  const addAppointment = (details) => {
    setAppointments((current) => [
      {
        ...details,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        status: 'Confirmed',
      },
      ...current,
    ])
  }

  const addDoctor = (doctor) => {
    setDoctors((current) => [
      ...current,
      {
        ...doctor,
        _id: `doc-${Date.now()}`,
        image: starterDoctors[0].image,
        degree: 'MBBS',
        about: `${doctor.name} is committed to providing thoughtful, patient-centered care.`,
        address: { line1: 'Carely Medical Centre', line2: 'London' },
      },
    ])
  }

  const updateDoctor = (id, doctor) => {
    setDoctors((current) =>
      current.map((item) => item._id === id ? { ...item, ...doctor } : item),
    )
  }

  const updateAppointmentStatus = (id, status) => {
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === id ? { ...appointment, status } : appointment,
      ),
    )
  }

  const findDoctors = (event) => {
    event.preventDefault()
    navigate('doctors')
  }

  return (
    <div className="app" data-theme="light">
      <Nav
        onNavigate={navigate}
        page={page}
      />

      {/* HOME PAGE */}

      <main className={`app-content${page === 'home' ? ' app-content-home' : ''}`}>
        {page === 'home' && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <span className="eyebrow"><span className="eyebrow-dot" /> Care that fits your life</span>
                <h1>Better health starts with the <span>right doctor.</span></h1>
                <p className="hero-description">
                  Find trusted specialists, book a time that works for you, and feel good about your care.
                </p>
                <div className="hero-proof">
                  <img src={assets.group_profiles} alt="Carely patients" />
                  <p><strong>15,000+</strong><span>people found their care</span></p>
                </div>

                   {/* Explore our network of trusted doctors and book your next appointment
                   in just a few clicks */}

                <button className="button button-light" onClick={() => navigate('doctors')} type="button">
                  Explore doctors <span aria-hidden="true">→</span>
                </button>
              </div>
              <div className="hero-visual">
                <div className="hero-note"><span className="hero-note-icon">✓</span><span><strong>Care made simple</strong><small>Book in just a few clicks</small></span></div>
                <img src={assets.header_img} alt="Doctor ready to help" />
                <div className="hero-caption"><span className="caption-pulse" /> Trusted care, on your schedule</div>
              </div>
            </section>

             {/* Doctor search form and specialties section */}

            <section className="quick-search" aria-label="Find a doctor">
              <div className="quick-search-heading">
                <span className="search-icon" aria-hidden="true">⌕</span>
                <span><strong>Find your doctor</strong><small>Search by name or specialty</small></span>
              </div>
              <form className="quick-search-form" onSubmit={findDoctors}>
                <label className="search-field">
                  <span>Doctor or specialty</span>
                  <input
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="e.g. Dr. Emily Larson"
                    value={search}
                  />
                </label>
                <label className="search-field search-speciality">
                  <span>Specialty</span>
                  <select onChange={(event) => setSpeciality(event.target.value)} value={speciality}>
                    <option value="All">All specialties</option>
                    {specialityData.map((item) => <option key={item.speciality}>{item.speciality}</option>)}
                  </select>
                </label>
                <button className="button button-primary search-submit" type="submit">Search doctors <span aria-hidden="true">→</span></button>
              </form>
            </section>

            <section className="section specialties-section">
              <div className="section-heading">
                <div><span className="eyebrow">Explore care</span><h2>Find care by specialty</h2></div>
                <p>Whatever you need, there’s a specialist ready to help.</p>
              </div>
              <div className="specialty-grid">
                {specialityData.map((item, index) => (
                  <button
                    className="specialty-card"
                    key={item.speciality}
                    onClick={() => { setSpeciality(item.speciality); navigate('doctors') }}
                    type="button"
                  >
                    <span className={`specialty-icon specialty-icon-${index + 1}`}><img alt="" src={item.image} /></span>
                    <strong>{item.speciality}</strong>
                    <span className="specialty-arrow" aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="section featured-section">
              <div className="section-heading">
                <div><span className="eyebrow">Meet your care team</span><h2>Doctors patients love</h2></div>
                <button className="text-button" onClick={() => navigate('doctors')} type="button">View all doctors <span aria-hidden="true">→</span></button>
              </div>
              <Doc doctors={doctors.slice(0, 4)} onBook={startBooking} showFilters={false} />
            </section>

            <section className="care-banner">
              <div className="care-banner-copy">
                <span className="eyebrow">Your next step</span>
                <h2>Make time for your health.</h2>
                <p>Meet compassionate doctors who put you first. Your appointment is only a few clicks away.</p>
                <button className="button button-light" onClick={() => navigate('doctors')} type="button">Find a doctor <span aria-hidden="true">→</span></button>
              </div>
              <img src={assets.appointment_img} alt="Patient booking an appointment" />
            </section>
          </>
        )}

        {/* Doctor search and booking pages */}

        {page === 'doctors' && (
          <Doc
            doctors={doctors}
            initialSpeciality={speciality}
            initialSearch={search}
            onBook={startBooking}
            showFilters
          />
        )}

        {page === 'booking' && (
          <Book
            doctors={doctors}
            initialDoctor={selectedDoctor}
            onBack={() => navigate('doctors')}
            onConfirm={addAppointment}
          />
        )}

        {/* Admin page */}

        {page === 'admin' && (
          <Admin
            appointments={appointments}
            doctors={doctors}
            onAddDoctor={addDoctor}
            onUpdateDoctor={updateDoctor}
            onStatusChange={updateAppointmentStatus}
          />
        )}
      </main>

        {/* Footer */}

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <img src={assets.logo} alt="Carely" />
            <p>Thoughtful care, made easier. Find the right doctor and book with confidence.</p>
          </div>
          <div className="footer-links">
            <strong>Explore</strong>
            <button onClick={() => navigate('doctors')} type="button">Find a doctor</button>
            <button onClick={() => navigate('booking')} type="button">Book an appointment</button>
          </div>
          <div className="footer-links">
            <strong>Here for you</strong>
            <span>Monday - Saturday</span>
            <span>9:00 AM - 8:00 PM</span>
            <a href="mailto:hello@carely.example">hello@carely.example</a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {currentYear} Carely Health. All rights reserved.</span><span>Care that starts with you.</span></div>
      </footer>
    </div>
  )
}

export default App
