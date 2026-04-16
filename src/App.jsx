const featuredShoes = [
  {
    name: "Aero Sprint",
    category: "Road Runner",
    price: "$129",
    accent: "sunrise",
    blurb: "Feather-light cushioning for long city miles.",
    image:
      "https://unsplash.com/photos/Z-sLNXaQ9v4/download?force=true&w=900"
  },
  {
    name: "Street Pulse",
    category: "Lifestyle",
    price: "$94",
    accent: "mint",
    blurb: "Clean daily style with all-day comfort support.",
    image:
      "https://unsplash.com/photos/7Jyh1QU7u-4/download?force=true&w=900"
  },
  {
    name: "Terra Vault",
    category: "Trail Ready",
    price: "$148",
    accent: "sand",
    blurb: "Tough grip and weather protection for rough paths.",
    image:
      "https://unsplash.com/photos/kLnlaZJ4SMA/download?force=true&w=900"
  },
  {
    name: "Court Nova",
    category: "Sport",
    price: "$118",
    accent: "sky",
    blurb: "Stable footwork and energy return for quick moves.",
    image:
      "https://unsplash.com/photos/FUR3LNiI2jc/download?force=true&w=900"
  }
];

const categories = [
  { title: "Running", note: "Engineered foam and breathable knit." },
  { title: "Sneakers", note: "Streetwear silhouettes for daily rotation." },
  { title: "Training", note: "Grip, support, and impact control." },
  { title: "Outdoor", note: "Built for trails, rain, and uneven ground." }
];

const storeHighlights = [
  "Curated shoe collections for running, training, and streetwear",
  "Quick product browsing with clean navigation and featured sections",
  "Fast add-to-cart actions for a smooth shopping flow",
  "Responsive layout that adapts across phone, tablet, and desktop",
  "Stylish hero presentation with product-led visuals",
  "Organized category cards to help customers shop faster",
  "Modern product gallery with clear pricing and actions",
  "Polished storefront sections ready for future e-commerce features"
];

const metrics = [
  { value: "250+", label: "shoe styles" },
  { value: "24h", label: "dispatch promise" },
  { value: "4.8/5", label: "customer rating" }
];

function App() {
  return (
    <div className="app-shell" id="top">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark">SC</div>
          <div>
            <p className="eyebrow">Shoes shopping app</p>
            <h1>SoleCraft</h1>
          </div>
        </div>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#collections">Collections</a>
          <a href="#benefits">Why us</a>
          <a href="#highlights">Highlights</a>
          <a href="#download">Shop now</a>
        </nav>

        <button className="outline-button">Cart (2)</button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Responsive React Storefront</p>
            <h2>Find your next favorite pair before they sell out.</h2>
            <p className="hero-text">
              A modern shoes shopping experience designed to adapt smoothly
              across mobile, tablet, and desktop screens with a clean,
              product-first layout.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#collections">
                Shop New Arrivals
              </a>
              <a className="text-link" href="#highlights">
                Explore the collection
              </a>
            </div>

            <div className="metric-grid">
              {metrics.map((metric) => (
                <article key={metric.label} className="metric-card">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-badge">Spring Drop</div>
            <div className="shoe-stage">
              <img
                className="hero-image"
                src="https://unsplash.com/photos/XiZ7pRvCzro/download?force=true&w=1200"
                alt=""
              />
              <div className="shoe-card shoe-card-main">
                <span className="card-tag">Best seller</span>
                <h3>Velocity Knit</h3>
                <p>Shock-absorbing sole with adaptive mesh upper.</p>
                <strong>$136</strong>
              </div>
              <div className="floating-panel">
                <span>Fast checkout</span>
                <strong>New season picks</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="category-strip" aria-label="Shoe categories">
          {categories.map((category) => (
            <article key={category.title} className="category-card">
              <h3>{category.title}</h3>
              <p>{category.note}</p>
            </article>
          ))}
        </section>

        <section className="section-block" id="collections">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Featured collection</p>
              <h2>Fresh picks for every kind of movement</h2>
            </div>
            <p>
              This section now uses flexbox so product cards wrap automatically
              on smaller screens and stack vertically on mobile.
            </p>
          </div>

          <div className="products">
            {featuredShoes.map((shoe) => (
              <article key={shoe.name} className={`card ${shoe.accent}`}>
                <div className="product-visual">
                  <img src={shoe.image} alt={shoe.name} />
                  <span>{shoe.category}</span>
                </div>
                <div className="product-copy">
                  <h3>{shoe.name}</h3>
                  <p>{shoe.blurb}</p>
                  <div className="product-footer">
                    <strong>{shoe.price}</strong>
                    <button>Add to cart</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block benefit-layout" id="benefits">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Why shoppers love it</p>
              <h2>Built to feel like a real shoes shopping experience</h2>
            </div>
          </div>

          <div className="benefit-grid">
            <article className="benefit-card">
              <h3>Mobile-first shopping</h3>
              <p>
                Compact navigation, tap-friendly controls, and readable product
                cards keep the experience usable on smaller devices.
              </p>
            </article>
            <article className="benefit-card">
              <h3>Adaptive product layout</h3>
              <p>
                Responsive grids, fluid spacing, and flexible typography let
                the UI scale smoothly without awkward breakpoints.
              </p>
            </article>
            <article className="benefit-card">
              <h3>Clear buying journey</h3>
              <p>
                Featured products, category browsing, and strong calls to action
                make it easy for shoppers to discover and choose products.
              </p>
            </article>
          </div>
        </section>

        <section className="section-block" id="highlights">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Store highlights</p>
              <h2>Everything a modern shoe store needs up front</h2>
            </div>
            <p>
              This section helps present the app as a proper e-commerce concept
              instead of a technical showcase.
            </p>
          </div>

          <div className="highlight-grid">
            {storeHighlights.map((item) => (
              <article key={item} className="highlight-card">
                <span className="highlight-dot" />
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="install-banner" id="download">
          <div>
            <p className="eyebrow">Shop the drop</p>
            <h2>Step into styles made for everyday movement.</h2>
            <p>
              Explore fresh arrivals, compare styles, and shop standout pairs
              built for comfort, performance, and everyday wear.
            </p>
          </div>
          <a className="primary-button" href="#top">
            Start Shopping
          </a>
        </section>
      </main>
    </div>
  );
}

export default App;
