import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home-hero">
      <div className="home-content">
        <h1>🚗 CarZone</h1>

        <p>
          Explore luxury, sports and premium cars
          from the world's leading automobile brands.
        </p>

        <Link
          to="/cars"
          className="explore-btn"
        >
          Explore Cars
        </Link>
      </div>
    </section>
  );
}

export default Home;