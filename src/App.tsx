import "./App.css";

function App() {
  return (
    <div className="church">

      <header className="navbar">
        <div className="logo">
          ✝ <span>Yehiwot-Birhan Church</span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#worship">Worship</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="join-btn">
          Join Us
        </a>
      </header>

      <main>

        <section id="home" className="hero">
          <div className="hero-content">

            <div className="cross">✝</div>

            <p className="small-title">
              WELCOME TO YEHIWOT-BIRHAN CHURCH
            </p>

            <h1>
              Faith, Hope
              <br />
              <span>and Love</span>
            </h1>

            <p>
              A Christ-centered church where we worship,
              grow in faith, and serve our community together.
            </p>

            <div className="buttons">
              <a href="#worship" className="gold-btn">
                Join Our Worship
              </a>

              <a href="#about" className="outline-btn">
                Learn More
              </a>
            </div>

          </div>
        </section>

        <section className="verse">
          <div>“</div>

          <p>
            For God so loved the world that he gave his one
            and only Son, that whoever believes in him shall
            not perish but have eternal life.
          </p>

          <strong>John 3:16</strong>
        </section>

        <section id="about" className="about section">

          <div className="image-box">
            <img
              src="https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1200&q=80"
              alt="Christian cross"
            />
          </div>

          <div>
            <p className="small-title">WHO WE ARE</p>

            <h2>
              A Church Built on
              <span> Faith</span>
            </h2>

            <p className="description">
              We are a community of believers following Jesus Christ
              and seeking to live according to God's Word.
            </p>

            <p className="description">
              Everyone is welcome to worship with us, build friendships,
              study the Bible, and grow in faith.
            </p>

            <a href="#contact" className="gold-btn">
              Connect With Us
            </a>
          </div>

        </section>

        <section id="worship" className="worship section">

          <div className="heading">
            <p className="small-title">WORSHIP WITH US</p>

            <h2>
              Come and <span>Worship</span>
            </h2>

            <p>
              Join us for worship, prayer, Bible study,
              and Christian fellowship.
            </p>
          </div>

          <div className="cards">

            <div className="card">
              <img
                src="https://images.unsplash.com/photo-1519491050282-cf00c82424b4?auto=format&fit=crop&w=900&q=80"
                alt="Church worship service"
              />

              <div className="card-body">
                <div className="icon">♪</div>

                <h3>Sunday Worship</h3>

                <p>
                  Worship together through music,
                  prayer, and God's Word.
                </p>

                <strong>Every Sunday</strong>
              </div>
            </div>

            <div className="card">
              <img
                src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=900&q=80"
                alt="Bible study"
              />

              <div className="card-body">
                <div className="icon">📖</div>

                <h3>Bible Study</h3>

                <p>
                  Learn more about Scripture and
                  grow deeper in your faith.
                </p>

                <strong>Every Friday</strong>
              </div>
            </div>

            <div className="card">
              <img
                src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=80"
                alt="Christian prayer"
              />

              <div className="card-body">
                <div className="icon">🙏</div>

                <h3>Prayer Meeting</h3>

                <p>
                  Come together to seek God through
                  prayer and fellowship.
                </p>

                <strong>Every Wednesday</strong>
              </div>
            </div>

          </div>

        </section>

        <section className="scripture">

          <div className="scripture-content">

            <div className="big-cross">✝</div>

            <h2>
              “The Lord is my shepherd;
              <br />
              I shall not want.”
            </h2>

            <p>Psalm 23:1</p>

          </div>

        </section>

        <section id="contact" className="contact section">

          <div className="heading">

            <p className="small-title">
              CONNECT WITH US
            </p>

            <h2>
              You Are <span>Welcome Here</span>
            </h2>

            <p>
              We would love to meet you and welcome you
              into our church family.
            </p>

          </div>

          <div className="contact-grid">

            <div className="contact-item">
              <div>📍</div>
              <h3>Location</h3>
              <p>
                Addis Ababa, Summit pepsi factory
              </p>
            </div>

            <div className="contact-item">
              <div>📞</div>
              <h3>Phone</h3>
              <p>
                +251 911632884
              </p>
            </div>

            <div className="contact-item">
              <div>✉</div>
              <h3>Email</h3>
              <p>
                info@yehiwotbirhanchurch.com
              </p>
            </div>

          </div>

        </section>

      </main>

      <footer>

        <div className="footer-logo">
          ✝ Yehiwot-Birhan Church
        </div>

        <p>
          Faith • Hope • Love
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#worship">Worship</a>
          <a href="#contact">Contact</a>
        </div>

        <hr />

        <small>
          © 2026 Yehiwot-Birhan Church
        </small>

      </footer>

    </div>
  );
}

export default App;