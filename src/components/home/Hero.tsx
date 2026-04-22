import  { Component } from "react";

export default class Hero extends Component {
  render() {
    return (
      <section id="hero" className="hero section">
        <div className="container" data-aos="fade-up" data-aos-delay={100}>
          <div className="hero-content">
            <div className="row align-items-center">
              <div
                className="col-lg-6 hero-text"
                data-aos="fade-right"
                data-aos-delay={200}
              >
                <div className="hero-badge">
                  <i className="bi bi-star-fill" />{" "}
                  <span>Premium Properties</span>
                </div>
                <h1>Discover Your Perfect Home in the Heart of the City</h1>
                <p>
                  Experience modern living with premium homes designed for
                  comfort, convenience, and style. Enjoy seamless access to
                  business hubs, schools, shopping centers, and public
                  transport—everything you need, right at your doorstep.
                </p>
                <div
                  className="search-form"
                  data-aos="fade-up"
                  data-aos-delay={300}
                >
                  <form action="">
                    <div className="row g-3">
                      <div className="col-12">
                        <div className="form-floating">
                          <input
                            type="text"
                            className="form-control"
                            id="location"
                            name="location"
                            required
                          />
                          <label htmlFor="location">Location</label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-floating">
                          <select
                            className="form-select"
                            id="property-type"
                            name="property_type"
                            required
                          >
                            <option value="">Select Type</option>
                            <option value="house">House</option>
                            <option value="apartment">Apartment</option>
                            <option value="condo">Condo</option>
                            <option value="townhouse">Townhouse</option>
                            <option value="land">Land</option>
                          </select>
                          <label htmlFor="property-type">Property Type</label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-floating">
                          <select
                            className="form-select"
                            id="price-range"
                            name="price_range"
                            required
                          >
                            <option value="">Price Range</option>
                            <option value="0-200000">Under $200K</option>
                            <option value="200000-500000">$200K - $500K</option>
                            <option value="500000-800000">$500K - $800K</option>
                            <option value="800000-1200000">
                              $800K - $1.2M
                            </option>
                            <option value="1200000+">Above $1.2M</option>
                          </select>
                          <label htmlFor="price-range">Price Range</label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-floating">
                          <select
                            className="form-select"
                            id="bedrooms"
                            name="bedrooms"
                          >
                            <option value="">Bedrooms</option>
                            <option value={1}>1 Bedroom</option>
                            <option value={2}>2 Bedrooms</option>
                            <option value={3}>3 Bedrooms</option>
                            <option value={4}>4 Bedrooms</option>
                            <option value="5+">5+ Bedrooms</option>
                          </select>
                          <label htmlFor="bedrooms">Bedrooms</label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-floating">
                          <select
                            className="form-select"
                            id="bathrooms"
                            name="bathrooms"
                          >
                            <option value="">Bathrooms</option>
                            <option value={1}>1 Bathroom</option>
                            <option value={2}>2 Bathrooms</option>
                            <option value={3}>3 Bathrooms</option>
                            <option value="4+">4+ Bathrooms</option>
                          </select>
                          <label htmlFor="bathrooms">Bathrooms</label>
                        </div>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn btn-search w-100">
                          <i className="bi bi-search" />
                          Search Properties
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
                <div
                  className="hero-stats"
                  data-aos="fade-up"
                  data-aos-delay={400}
                >
                  <div className="row">
                    <div className="col-4">
                      <div className="stat-item">
                        <h3>
                          <span
                            data-purecounter-start={0}
                            data-purecounter-end={2847}
                            data-purecounter-duration={1}
                            className="purecounter"
                          />
                          +
                        </h3>
                        <p>Properties Listed</p>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="stat-item">
                        <h3>
                          <span
                            data-purecounter-start={0}
                            data-purecounter-end={156}
                            data-purecounter-duration={1}
                            className="purecounter"
                          />
                          +
                        </h3>
                        <p>Verified Agents</p>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="stat-item">
                        <h3>
                          <span
                            data-purecounter-start={0}
                            data-purecounter-end={98}
                            data-purecounter-duration={1}
                            className="purecounter"
                          />
                          %
                        </h3>
                        <p>Client Satisfaction</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* End Hero Text */}
              <img
                src="/assets/img/real-estate/property-exterior-3.webp"
                alt="Luxury Property"
                className="img-fluid"
                style={{ width: "300px", border: "2px solid red" }}
              />
              <div className="col-lg-6 hero-images">
                <div className="image-stack">
                  <div className="main-image">
                    <img
                      src="/assets/img/real-estate/property-exterior-3.webp"
                      alt="Luxury Property"
                      className="img-fluid"
                      style={{ width: "300px", border: "2px solid red" }}
                    />
                    <div className="property-tag">
                      <span className="price">$850,000</span>
                      <span className="type">Featured</span>
                    </div>
                  </div>
                  <div className="secondary-image">
                    <img
                      src="/assets/img/real-estate/property-interior-7.webp"
                      alt="Property Interior"
                      className="img-fluid"
                    />
                  </div>
                  <div className="floating-card">
                    <div className="agent-info">
                      <img
                        src="/assets/img/real-estate/agent-4.webp"
                        alt="Agent"
                        className="agent-avatar"
                      />
                      <div className="agent-details">
                        <h5>Sarah Johnson</h5>
                        <p>Top Real Estate Agent</p>
                        <div className="rating">
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                          <span>4.9 (127 reviews)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* End Hero Images */}
            </div>
          </div>
        </div>
      </section>
    );
  }
}
