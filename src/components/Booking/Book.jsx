import { useState } from 'react'
import { assets } from '../../assets/assets_frontend/assets'
import Pay from '../Payment/pay'
import './Book.css'



const makeAvailableDays = () => Array.from({ length: 5 }, (_, index) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + index + 1)
  const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  return { value, label: date.toLocaleDateString('en-US', { weekday: 'short' }), day: date.getDate(), month: date.toLocaleDateString('en-US', { month: 'short' }) }
})

const slots = ['09:00 AM', '10:30 AM', '12:00 PM', '02:30 PM', '04:00 PM', '05:30 PM']
const availableDays = makeAvailableDays()


//  Docterid,selectedDay,selectedSlot,patient,showPayment,paymentReceipt,confirmed,selectedDoctor active 

const Book = ({ doctors = [], initialDoctor, onBack, onConfirm }) => {
  const [doctorId, setDoctorId] = useState(initialDoctor?._id ?? doctors[0]?._id ?? '')
  const [selectedDay, setSelectedDay] = useState(availableDays[0]?.value ?? '')
  const [selectedSlot, setSelectedSlot] = useState('')
  const [patient, setPatient] = useState({ name: '', email: '', phone: '' })
  const [showPayment, setShowPayment] = useState(false)
  const [paymentReceipt, setPaymentReceipt] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  const selectedDoctor = doctors.find((doctor) => doctor._id === doctorId)

  const updatePatient = (event) => {
    setPatient((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const submitBooking = (event) => {
    event.preventDefault()
    if (!selectedDoctor || !selectedDay || !selectedSlot) return

    setShowPayment(true)
  }

  const finishDemoPayment = (receipt) => {
    const appointment = {
      doctor: selectedDoctor,
      date: selectedDay,
      time: selectedSlot,
      patient: { ...patient },
      payment: receipt,
    }
    onConfirm?.(appointment)
    setPaymentReceipt(receipt)
    setShowPayment(false)
    setConfirmed(true)
  }

  const formattedDate = selectedDay
    ? new Date(`${selectedDay}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    : ''

  return (
    <section className="booking-page">
      <div className="booking-heading">
        <span className="eyebrow">A healthier you starts here</span>
        <h1>Book an appointment</h1>
        <p>Choose your doctor and a convenient time. We’ll take care of the rest.</p>
      </div>

      {confirmed ? (
        <div className="booking-success">
          <div className="success-mark">✓</div>
          <span className="eyebrow">Demo checkout complete</span>
          <h2>You’re in good hands, {patient.name.split(' ')[0]}.</h2>
          <p>Your visit with <strong>{selectedDoctor?.name}</strong> is set for <strong>{formattedDate}</strong> at <strong>{selectedSlot}</strong>.</p>
          <div className="success-details"><span>Confirmation sent to</span><strong>{patient.email}</strong></div>
          <div className="payment-receipt-note">
            <strong>Demo payment recorded · ${selectedDoctor?.fees}</strong>
            <span>{paymentReceipt?.method === 'stripe' ? 'Stripe' : 'Razorpay'} checkout preview · {paymentReceipt?.transactionId}</span>
            <small>No real payment was made.</small>
          </div>
          <div className="success-actions">
            <button className="button button-primary" onClick={() => { setConfirmed(false); setShowPayment(false); setPaymentReceipt(null); setSelectedSlot(''); setPatient({ name: '', email: '', phone: '' }) }} type="button">Book another visit</button>
            <button className="text-button" onClick={onBack} type="button">Back to doctors</button>
          </div>
        </div>
      ) : showPayment && selectedDoctor ? (
        <Pay
          amount={selectedDoctor.fees}
          date={formattedDate}
          doctor={selectedDoctor}
          onBack={() => setShowPayment(false)}
          onSuccess={finishDemoPayment}
          time={selectedSlot}
        />
      ) : (
        <form className="booking-layout" onSubmit={submitBooking}>
          <div className="booking-main">
            <section className="booking-step">
              <div className="step-heading"><span className="step-number">01</span><div><h2>Choose your doctor</h2><p>Select the specialist you’d like to see.</p></div></div>
              <div className="booking-doctors">
                {doctors.map((doctor) => (
                  <button
                    aria-pressed={doctorId === doctor._id}
                    className={`booking-doctor${doctorId === doctor._id ? ' selected' : ''}`}
                    key={doctor._id}
                    onClick={() => setDoctorId(doctor._id)}
                    type="button"
                  >
                    <img alt="" src={doctor.image} />
                    <span className="booking-doctor-info"><strong>{doctor.name}</strong><small>{doctor.speciality}</small></span>
                    <span className="booking-doctor-fee">${doctor.fees}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="booking-step">
              <div className="step-heading"><span className="step-number">02</span><div><h2>Pick a date & time</h2><p>Appointments are available over the next five days.</p></div></div>
              <div className="date-picker">
                {availableDays.map((day) => (
                  <button aria-pressed={selectedDay === day.value} className={`date-option${selectedDay === day.value ? ' selected' : ''}`} key={day.value} onClick={() => setSelectedDay(day.value)} type="button">
                    <span>{day.label}</span><strong>{day.day}</strong><small>{day.month}</small>
                  </button>
                ))}
              </div>
              <div className="time-slots">
                {slots.map((slot) => (
                  <button aria-pressed={selectedSlot === slot} className={`time-slot${selectedSlot === slot ? ' selected' : ''}`} key={slot} onClick={() => setSelectedSlot(slot)} type="button">{slot}</button>
                ))}
              </div>
              {!selectedSlot ? <p className="slot-hint">Select an available time to continue.</p> : null}
            </section>

              

            <section className="booking-step patient-step">
              <div className="step-heading"><span className="step-number">03</span><div><h2>Your details</h2><p>We’ll use these details to confirm your visit.</p></div></div>
              <div className="patient-fields">
                <label>Full name<input autoComplete="name" name="name" onChange={updatePatient} placeholder="Your name" required value={patient.name} /></label>
                <label>Email address<input autoComplete="email" name="email" onChange={updatePatient} placeholder="you@example.com" required type="email" value={patient.email} /></label>
                <label>Phone number<input autoComplete="tel" name="phone" onChange={updatePatient} placeholder="+1 (555) 000-0000" required type="tel" value={patient.phone} /></label>
              </div>
            </section>
          </div>

          <aside className="booking-summary">
            <span className="eyebrow">Your visit</span>
            <h2>Appointment summary</h2>
            {selectedDoctor ? (
              <>
                <div className="summary-doctor"><img alt="" src={selectedDoctor.image} /><div><strong>{selectedDoctor.name}</strong><span>{selectedDoctor.speciality}</span></div></div>
                <div className="summary-line"><span>Date</span><strong>{formattedDate}</strong></div>
                <div className="summary-line"><span>Time</span><strong>{selectedSlot || 'Choose a time'}</strong></div>
                <div className="summary-line summary-total"><span>Consultation fee</span><strong>${selectedDoctor.fees}</strong></div>
                <button className="button button-primary summary-submit" disabled={!selectedSlot} type="submit">Confirm appointment <span aria-hidden="true">→</span></button>
              </>
            ) : <p className="summary-empty">No doctors are available right now.</p>}
            <div className="summary-reassurance"><img alt="" src={assets.verified_icon} /><span><strong>Care you can trust</strong><small>Your information stays private.</small></span></div>
            <button className="text-button summary-back" onClick={onBack} type="button">← Back to doctors</button>
          </aside>
        </form>
      )}
    </section>
  )
}

export default Book