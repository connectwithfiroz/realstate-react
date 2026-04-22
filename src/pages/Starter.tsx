import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollTop from "../components/ScrollTop";

export default function Starter() {
  return (
    <>
      <Header />

      <main className="main">
        {/* MAIN CONTENT FROM HTML GOES HERE */}
        <section className="container mt-5">
          <h1>Welcome to Real Estate</h1>
        </section>
      </main>

      <Footer />
      <ScrollTop />
    </>
  );
}
