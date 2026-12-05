import { useMemo, useState } from 'react'
import { specialityData } from '../../assets/assets_frontend/assets'
import './Doc.css'

const Doc = ({
  doctors = [],
  initialSearch = '',
  initialSpeciality = 'All',
  onBook,
  showFilters = true,
  limit,
}) => {
  const [search, setSearch] = useState(initialSearch)
  const [speciality, setSpeciality] = useState(initialSpeciality)

  const visibleDoctors = useMemo(() => {
    const query = search.trim().toLowerCase()
    const results = doctors.filter((doctor) => {
      const matchesSearch =
        !query ||
        `${doctor.name ?? ''} ${doctor.speciality ?? ''}`
          .toLowerCase()
          .includes(query)
      const matchesSpeciality =
        speciality === 'All' || doctor.speciality === speciality
      return matchesSearch && matchesSpeciality
    })

    return typeof limit === 'number' ? results.slice(0, limit) : results
  }, [doctors, limit, search, speciality])

  const clearFilters = () => {
    setSearch('')
    setSpeciality('All')
  }

  return (
    <section className={`doctor-section${showFilters ? ' doctor-page' : ' doctor-featured'}`}>
      {showFilters ? (
        <div className="doctor-page-heading">
          <div>
            <span className="eyebrow">The people behind your care</span>
            <h1>Find your doctor</h1>
            <p>
              Get to know our specialists and choose the care that feels right
              for you.
            </p>
          </div>
          <div className="doctor-count">
            <strong>{visibleDoctors.length.toString().padStart(2, '0')}</strong>
            <span>
              doctors
              <br />
              available
            </span>
          </div>
        </div>
      ) : null}

            {/* Doctor search form and specialties section */}

      {showFilters ? (
        <div className="doctor-filters">
          <label className="doctor-search">
            <span className="sr-only">Search doctors</span>
            <span aria-hidden="true">⌕</span>
            <input
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or specialty"
              value={search}
            />
          </label>
          <label className="filter-select">
            <span className="sr-only">Filter by specialty</span>
            <select
              onChange={(event) => setSpeciality(event.target.value)}
              value={speciality}
            >
              <option value="All">All specialties</option>
              {specialityData.map((item) => (
                <option key={item.speciality} value={item.speciality}>
                  {item.speciality}
                </option>
              ))}
            </select>
          </label>
        </div>
      ) : null}

      <div className="doctor-grid">
        {visibleDoctors.map((doctor) => (
          <article className="doctor-card" key={doctor._id ?? doctor.name}>
            <div className="doctor-photo-wrap">
              <img
                alt={doctor.name}
                className="doctor-photo"
                loading="lazy"
                src={doctor.image}
              />
              <span className="doctor-availability">
                <span />
                Available
              </span>
            </div>
            <div className="doctor-card-body">
              <div className="doctor-speciality">{doctor.speciality}</div>
              <h3>{doctor.name}</h3>
              <p className="doctor-credentials">
                {doctor.degree}
                {doctor.degree && doctor.experience ? <span>·</span> : null}
                {doctor.experience ? `${doctor.experience} experience` : null}
              </p>
              <div className="doctor-card-footer">
                <span className="doctor-fee">
                  <small>Consultation</small>
                  <strong>{doctor.fees}</strong>
                </span>
                <button
                  aria-label={`Book an appointment with ${doctor.name}`}
                  className="doctor-book-button"
                  onClick={() => onBook?.(doctor)}
                  type="button"
                >
                  Book
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </article>
        ))}

        {visibleDoctors.length === 0 ? (
          <div className="empty-doctors">
            <span aria-hidden="true">⌕</span>
            <h3>No doctors found</h3>
            <p>Try a different name or choose another specialty.</p>
            <button
              className="text-button"
              onClick={clearFilters}
              type="button"
            >
              Clear filters
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default Doc