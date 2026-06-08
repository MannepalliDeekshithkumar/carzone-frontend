import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddCar() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    image: "",
    description: "",
    fuelType: "",
    transmission: "",
    mileage: "",
    topSpeed: "",
    price: "",
    rating: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await api.post("/cars", {
      ...formData,
      features: ["ABS", "Airbags"]
    });

    navigate("/cars");
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h2>Add New Car</h2>

        <input type="text" name="name" placeholder="Car Name" onChange={handleChange} />
        <input type="text" name="brand" placeholder="Brand" onChange={handleChange} />
        <input type="text" name="image" placeholder="Image URL" onChange={handleChange} />
        <input type="text" name="fuelType" placeholder="Fuel Type" onChange={handleChange} />
        <input type="text" name="transmission" placeholder="Transmission" onChange={handleChange} />
        <input type="text" name="mileage" placeholder="Mileage" onChange={handleChange} />
        <input type="text" name="topSpeed" placeholder="Top Speed" onChange={handleChange} />
        <input type="number" name="price" placeholder="Price" onChange={handleChange} />
        <input type="number" step="0.1" name="rating" placeholder="Rating" onChange={handleChange} />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <button className="submit-btn">
          Add Car
        </button>
      </form>
    </div>
  );
}

export default AddCar;