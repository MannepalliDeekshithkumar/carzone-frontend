import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <AppRoutes />
      </main>

      <footer className="footer">
        © 2026 CarZone | Premium Car Explorer
      </footer>
    </>
  );
}

export default App;