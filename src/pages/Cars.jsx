import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import CarCard from "../components/CarCard";

function Cars() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [fuelType, setFuelType] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    getCars();
  }, []);

  async function getCars() {
    try {
      const response = await api.get("/cars");
      setCars(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  const filteredCars = cars.filter((car) => {
    const searchMatch = car.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const brandMatch =
      brand === "All" || car.brand === brand;

    const fuelMatch =
      fuelType === "All" || car.fuelType === fuelType;

    return searchMatch && brandMatch && fuelMatch;
  });

  const finalCars = [...filteredCars];

  if (sort === "high") {
    finalCars.sort((a, b) => b.rating - a.rating);
  }

  if (sort === "low") {
    finalCars.sort((a, b) => a.rating - b.rating);
  }

  return (
    <>
      <div className="cars-header">
        <h1 className="page-title">Popular Cars</h1>

        <Link to="/add-car" className="add-btn">
          Add Car
        </Link>
      </div>

      <h3 className="filter-title">
        Find Your Dream Car
      </h3>

      <div className="filters">
        <input
          type="text"
          placeholder="Search Car"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >
          <option value="All">All Brands</option>
          <option value="BMW">BMW</option>
          <option value="Audi">Audi</option>
          <option value="Lamborghini">Lamborghini</option>
          <option value="Porsche">Porsche</option>
          <option value="Mercedes">Mercedes</option>
          <option value="Tesla">Tesla</option>
        </select>

        <select
          value={fuelType}
          onChange={(e) => setFuelType(e.target.value)}
        >
          <option value="All">All Fuel Types</option>
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
          <option value="Electric">Electric</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort Rating</option>
          <option value="high">High To Low</option>
          <option value="low">Low To High</option>
        </select>
      </div>

      {finalCars.length === 0 ? (
        <h2 className="empty-favorites">
          No Cars Found
        </h2>
      ) : (
        <div className="cars-container">
          {finalCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              getCars={getCars}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default Cars;