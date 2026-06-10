import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function BookCar() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    paymentMode: "Cash"
  });

  useEffect(() => {
    getCar();
  }, []);

  async function getCar() {
    try {
      const response = await api.get(`/cars/${id}`);
      setCar(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.post("/bookings", {
        ...formData,
        carId: car.id,
        carName: car.name,
        brand: car.brand,
        price: car.price,
        image: car.image,
        status: "Booked"
      });

      alert(`${car.name} booked successfully!`);

      navigate("/my-bookings");
    } catch (error) {
      console.log(error);
      alert("Booking failed. Please check backend server.");
    }
  }

  if (!car) {
    return <h2 className="empty-favorites">Loading...</h2>;
  }

  return (
    <div className="form-container">
      <h2>Book Car Online</h2>

      <h3>{car.name}</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <select
          name="paymentMode"
          value={formData.paymentMode}
          onChange={handleChange}
        >
          <option value="Cash">Cash</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
          <option value="EMI">EMI</option>
        </select>

        <button className="submit-btn">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default BookCar;