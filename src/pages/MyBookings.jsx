import { useEffect, useState } from "react";
import api from "../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    getBookings();
  }, []);

  async function getBookings() {
    const response = await api.get("/bookings");
    setBookings(response.data);
  }

  async function cancelBooking(id) {
    await api.delete(`/bookings/${id}`);
    getBookings();
  }

  if (bookings.length === 0) {
    return (
      <h2 className="empty-favorites">
        No Bookings Found
      </h2>
    );
  }

  return (
    <>
      <h1 className="page-title">My Bookings</h1>

      <div className="cars-container">
        {bookings.map((booking) => (
          <div className="card" key={booking.id}>
            <img
              src={booking.image}
              alt={booking.carName}
            />

            <div className="card-content">
              <h3>{booking.carName}</h3>

              <p>{booking.brand}</p>

              <p>₹ {booking.price}</p>

              <p>Name: {booking.name}</p>

              <p>Phone: {booking.phone}</p>

              <p>Payment: {booking.paymentMode}</p>

              <p>Status: {booking.status}</p>

              <button
                className="delete-btn"
                onClick={() => cancelBooking(booking.id)}
              >
                Cancel Booking
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default MyBookings;