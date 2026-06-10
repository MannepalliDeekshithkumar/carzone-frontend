import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function CarDetails() {
  const { id } = useParams();

  const [car, setCar] = useState(null);

  useEffect(() => {
    getCar();
  }, []);

  async function getCar() {
    try {
      const response = await api.get(
        `/cars/${id}`
      );

      setCar(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  if (!car) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">
      <img
        src={car.image}
        alt={car.name}
      />

      <h1>{car.name}</h1>

      <p>{car.description}</p>

      <h3>Brand</h3>
      <p>{car.brand}</p>

      <h3>Fuel Type</h3>
      <p>{car.fuelType}</p>

      <h3>Transmission</h3>
      <p>{car.transmission}</p>

      <h3>Mileage</h3>
      <p>{car.mileage}</p>

      <h3>Top Speed</h3>
      <p>{car.topSpeed}</p>

      <h3>Price</h3>
      <p>₹ {car.price}</p>

      <h3>Rating</h3>
      <p>{car.rating}</p>

      <Link
           to={`/book-car/${car.id}`}
          className="add-btn"
             >
            Book Now
             </Link>

      <h3>Features</h3>

      <ul>
        {car.features.map(
          (feature, index) => (
            <li key={index}>{feature}</li>
          )
        )}
      </ul>
    </div>
  );
}

export default CarDetails;