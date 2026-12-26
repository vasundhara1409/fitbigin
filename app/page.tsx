export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <h1 className="logo">FITBEGIN</h1>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#contact">Contact</a>
        </div>
        <button>Join Now</button>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <div>
        <h1>Transform Your Body, Transform Your Life</h1>
        <h2>Build Your Best Version</h2>
        <p>
  Join FitBigin and start your fitness journey today.
  Build strength, stay healthy, and become your best self.
</p>
<button style={{ display: "block", margin: "20px auto" }}>
  Get Started
</button>
</div>
<div className="hero-image">
<img
  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-dtP9EYQCPr-zUMqzSxQ41Lx7yrqWPpUdra5Ukc5F9g&s=10"
  alt="Virat Kohli Fitness"
  width="400"
  height="450"
  style={{
    objectFit: "cover",
    borderRadius: "20px"
  }}
/>
</div>
          
          
          <p>Start your fitness journey today with FITBEGIN.</p>
          
        </div>
      </section>
      <section id="about" className="about">
  <h2>About FitBigin</h2>
  <p>
    FitBigin is your fitness partner. We help you build strength,
    improve your health, and achieve your fitness goals.
  </p>
</section>
<section id="programs" className="programs">
  <h2>Our Programs</h2>

  <div className="program-card">
    <h3>Weight Training</h3>
    <p>Build strength and muscle with effective workouts.</p>
  </div>

  <div className="program-card">
    <h3>Cardio Training</h3>
    <p>Improve your stamina and keep your heart healthy.</p>
  </div>

  <div className="program-card">
    <h3>Yoga & Fitness</h3>
    <p>Improve flexibility, balance, and mental wellness.</p>
  </div>
</section>
<section id="contact" className="contact">
  <h2>Contact Us</h2>
  <p>Ready to start your fitness journey?</p>
  <p>Email: fitbigin@gmail.com</p>
  <button>Join Us Today</button>
</section>

      <section id="about" className="about">
        <h2>ABOUT FITBEGIN</h2>
        <p>Your fitness journey starts here. Stay strong, stay healthy.</p>
      </section>

      <section id="programs" className="about">
        <h2>OUR PROGRAMS</h2>
        <p>Strength Training | Cardio | Personal Training</p>
      </section>

      <section id="contact" className="about">
        <h2>CONTACT US</h2>
        <p>Start your transformation today!</p>
      </section>
    </main>
  );
}