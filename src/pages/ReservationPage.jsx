import Reservation from '../components/Reservation'

export default function ReservationPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#1A1A1A', paddingTop: 72 }}>
      <Reservation compact={true} />
    </div>
  )
}
