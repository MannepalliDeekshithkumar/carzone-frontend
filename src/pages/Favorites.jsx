import { useDispatch, useSelector } from "react-redux";
import { removeFavorite } from "../features/favoriteSlice";

function Favorites() {
  const dispatch = useDispatch();

  const favorites = useSelector(
    state => state.favorites
  );

  return (
    <div>
      <h1 className="page-title">Favorite Cars</h1>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <h2>No Favorite Cars</h2>
          <p>Add cars from the Cars page.</p>
        </div>
      ) : (
        <div className="cars-container">
          {favorites.map(car => (
            <div key={car.id} className="card">
              <img src={car.image} alt={car.name} />

              <h3>{car.name}</h3>

              <p>{car.brand}</p>

              <p>⭐ {car.rating}</p>

              <button
                className="delete-btn remove-fav"
                onClick={() => dispatch(removeFavorite(car.id))}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;