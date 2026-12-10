
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CustomerLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}

export default CustomerLayout;
