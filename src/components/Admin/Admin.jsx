import { useState } from 'react'
import { assets } from '../../assets/assets_admin/assets'
import { specialityData } from '../../assets/assets_frontend/assets'
import './Admin.css'

const formatDate = (value) => {
  if (!value) return '—'
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const Admin = ({ appointments = [], doctors = [], onAddDoctor, onUpdateDoctor, onStatusChange }) => {
  const [section, setSection] = useState('Overview')
  const [showForm, setShowForm] = useState(false)
  const [editingDoctorId, setEditingDoctorId] = useState(null)
  const [doctorForm, setDoctorForm] = useState({
    name: '',
    speciality: specialityData[0].speciality,
    degree: 'MBBS',
    experience: '',
    fees: '',
  })
  const completedTotal = appointments
    .filter((appointment) => appointment.status === 'Completed')
    .reduce((total, appointment) => total + Number(appointment.doctor?.fees ?? 0), 0)

  const submitDoctor = (event) => {
    event.preventDefault()
    const details = {
      ...doctorForm,
      experience: `${doctorForm.experience} Years`,
      fees: Number(doctorForm.fees),
    }

    if (editingDoctorId) {
      onUpdateDoctor?.(editingDoctorId, details)
    } else {
      onAddDoctor?.(details)
    }

    setEditingDoctorId(null)
    setDoctorForm({ name: '', speciality: specialityData[0].speciality, degree: 'MBBS', experience: '', fees: '' })
    setShowForm(false)
  }

  const openAddDoctor = () => {
    setEditingDoctorId(null)
    setDoctorForm({ name: '', speciality: specialityData[0].speciality, degree: 'MBBS', experience: '', fees: '' })
    setShowForm(true)
  }

  const openEditDoctor = (doctor) => {
    setEditingDoctorId(doctor._id)
    setDoctorForm({
      name: doctor.name,
      speciality: doctor.speciality,
      degree: doctor.degree || 'MBBS',
      experience: String(doctor.experience).replace(/\D/g, ''),
      fees: String(doctor.fees),
    })
    setShowForm(true)
  }

  const closeDoctorForm = () => {
    setShowForm(false)
    setEditingDoctorId(null)
  }

  const updateDoctorForm = (event) => {
    setDoctorForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <img alt="Carely admin" className="admin-logo" src={assets.admin_logo} />
        <span className="admin-nav-label">WORKSPACE</span>
        <nav aria-label="Admin sections" className="admin-nav">
          {[
            { label: 'Overview', icon: assets.home_icon },
            { label: 'Appointments', icon: assets.appointments_icon },
            { label: 'Doctors', icon: assets.doctor_icon },
          ].map((item) => (
            <button className={`admin-nav-item${section === item.label ? ' active' : ''}`} key={item.label} onClick={() => setSection(item.label)} type="button">
              <img alt="" src={item.icon} />{item.label}
              {item.label === 'Appointments' ? <span className="admin-nav-count">{appointments.length}</span> : null}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-bottom"><span className="admin-avatar">A</span><span><strong>Admin account</strong><small>Workspace manager</small></span></div>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar"><div><span className="eyebrow">CARELY ADMIN</span><h1>{section}</h1></div><div className="admin-live"><span /> Local demo dashboard</div></div>

        {section === 'Overview' ? (
          <>
            <div className="admin-welcome"><div><span className="eyebrow">YOUR PRACTICE, AT A GLANCE</span><h2>Good care starts with a clear view.</h2><p>Manage your doctors and keep up with patient visits.</p></div><div className="welcome-decoration">✳</div></div>
            <div className="admin-stats">
              <article className="admin-stat"><span className="stat-icon stat-blue"><img alt="" src={assets.appointments_icon} /></span><span className="stat-label">Total appointments</span><strong>{appointments.length}</strong><small>Across all visits</small></article>
              <article className="admin-stat"><span className="stat-icon stat-green"><img alt="" src={assets.patients_icon} /></span><span className="stat-label">Registered doctors</span><strong>{doctors.length}</strong><small>Care team members</small></article>
              <article className="admin-stat"><span className="stat-icon stat-purple"><img alt="" src={assets.earning_icon} /></span><span className="stat-label">Completed fees</span><strong>${completedTotal}</strong><small>From completed visits</small></article>
            </div>
            <AppointmentTable appointments={appointments.slice(0, 5)} onStatusChange={onStatusChange} />
            <button className="admin-secondary-button" onClick={() => setSection('Appointments')} type="button">View all appointments <span aria-hidden="true">→</span></button>
          </>
        ) : null}

        {section === 'Appointments' ? (
          <AppointmentTable appointments={appointments} onStatusChange={onStatusChange} />
        ) : null}

        {section === 'Doctors' ? (
          <section className="admin-table-card">
            <div className="admin-table-heading"><div><span className="eyebrow">YOUR CARE TEAM</span><h2>Doctors <span className="table-count">{doctors.length}</span></h2></div><button className="button button-primary admin-add-button" onClick={openAddDoctor} type="button"><img alt="" src={assets.add_icon} /> Add doctor</button></div>
            <div className="table-scroll"><table><thead><tr><th>Doctor</th><th>Specialty</th><th>Experience</th><th>Consultation</th><th>Action</th></tr></thead><tbody>
              {doctors.map((doctor) => <tr key={doctor._id}><td><div className="table-person"><img alt="" src={doctor.image} /><span><strong>{doctor.name}</strong><small>{doctor.degree}</small></span></div></td><td>{doctor.speciality}</td><td>{doctor.experience}</td><td>${doctor.fees}</td><td><button className="doctor-edit-button" onClick={() => openEditDoctor(doctor)} type="button">Edit</button></td></tr>)}
              {doctors.length === 0 ? <tr><td className="table-empty" colSpan="5">No doctors yet. Add your first care team member.</td></tr> : null}
            </tbody></table></div>
          </section>
        ) : null}
      </main>

      {showForm ? (
        <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDoctorForm() }} role="presentation">
          <section aria-labelledby="doctor-form-title" aria-modal="true" className="admin-modal" role="dialog">
            <button aria-label="Close" className="modal-close" onClick={closeDoctorForm} type="button">×</button>
            <span className="eyebrow">{editingDoctorId ? 'UPDATE CARE TEAM DETAILS' : 'GROW YOUR CARE TEAM'}</span>
            <h2 id="doctor-form-title">{editingDoctorId ? 'Edit doctor' : 'Add a doctor'}</h2>
            <p>{editingDoctorId ? 'Changes are saved to the doctor directory immediately.' : 'New doctors will appear in the directory immediately.'}</p>
            <form className="admin-doctor-form" onSubmit={submitDoctor}>
              <label>Doctor name<input autoComplete="name" name="name" onChange={updateDoctorForm} placeholder="Dr. Alex Morgan" required value={doctorForm.name} /></label>
              <label>Specialty<select name="speciality" onChange={updateDoctorForm} value={doctorForm.speciality}>{specialityData.map((item) => <option key={item.speciality}>{item.speciality}</option>)}</select></label>
              <label>Qualification<input name="degree" onChange={updateDoctorForm} placeholder="MBBS" required value={doctorForm.degree} /></label>
              <div className="form-row"><label>Years of experience<input min="0" name="experience" onChange={updateDoctorForm} required type="number" value={doctorForm.experience} /></label><label>Consultation fee ($)<input min="0" name="fees" onChange={updateDoctorForm} required type="number" value={doctorForm.fees} /></label></div>
              <button className="button button-primary" type="submit">{editingDoctorId ? 'Save changes' : 'Add to care team'} <span aria-hidden="true">→</span></button>
            </form>
          </section>
        </div>
      ) : null}
    </div>
  )
}

const AppointmentTable = ({ appointments, onStatusChange }) => (
  <section className="admin-table-card">
    <div className="admin-table-heading"><div><span className="eyebrow">PATIENT VISITS</span><h2>Recent appointments <span className="table-count">{appointments.length}</span></h2></div></div>
    <div className="table-scroll"><table><thead><tr><th>Patient</th><th>Doctor</th><th>Date & time</th><th>Fee</th><th>Status</th></tr></thead><tbody>
      {appointments.map((appointment) => <tr key={appointment.id}><td><div className="patient-name"><span>{appointment.patient.name.charAt(0).toUpperCase()}</span><div><strong>{appointment.patient.name}</strong><small>{appointment.patient.email}</small></div></div></td><td><div className="table-person compact"><img alt="" src={appointment.doctor.image} /><span><strong>{appointment.doctor.name}</strong><small>{appointment.doctor.speciality}</small></span></div></td><td>{formatDate(appointment.date)}<small className="cell-subtext">{appointment.time}</small></td><td>${appointment.doctor.fees}{appointment.payment?.status === 'demo' ? <small className="cell-subtext">Demo paid</small> : null}</td><td><select aria-label={`Appointment status for ${appointment.patient.name}`} className={`status-select status-${appointment.status.toLowerCase()}`} onChange={(event) => onStatusChange?.(appointment.id, event.target.value)} value={appointment.status}><option>Confirmed</option><option>Completed</option><option>Cancelled</option></select></td></tr>)}
      {appointments.length === 0 ? <tr><td className="table-empty" colSpan="5"><span className="empty-calendar">✳</span><strong>No appointments yet</strong><small>New bookings will show up here.</small></td></tr> : null}
    </tbody></table></div>
  </section>
)

export default Admin