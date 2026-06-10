import { Link } from "react-router-dom";
import api from "../services/api";
import { useDispatch } from "react-redux";
import { addFavorite } from "../features/favoriteSlice";

function CarCard({ car, getCars }) {
  const dispatch = useDispatch();

  function handleFavorite() {
    dispatch(addFavorite(car));

    alert(`${car.name} added to Favorites ❤️`);
  }

  async function deleteCar() {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${car.name}?`
    );

    if (confirmDelete) {
      await api.delete(`/cars/${car.id}`);

      alert("🗑️ Car deleted successfully!");

      getCars();
    }
  }

  return (
    <div className="card">
      <img src={car.image} alt={car.name} />

      <h3>{car.name}</h3>

      <p>{car.brand}</p>

      <p>{car.fuelType}</p>

      <p>⭐ {car.rating}</p>

      <button
        className="favorite-btn"
        onClick={handleFavorite}
      >
        ❤️ Add Favorite
      </button>

      <div className="card-actions">
        <Link
          className="view-btn"
          to={`/cars/${car.id}`}
        >
          View
        </Link>

        <Link
          className="edit-btn"
          to={`/edit-car/${car.id}`}
        >
          Edit
        </Link>

        <button
          className="delete-btn"
          onClick={deleteCar}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default CarCard;