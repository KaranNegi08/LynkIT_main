import { useState, useEffect } from "react";
import "./Hero.css";
import { heroSlides } from "./heroData";
import heroVideo from "../assets/hero-video.mp4";
// import { useNavigate } from "react-router-dom";



const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = heroSlides[activeSlide];

  // const navigate = useNavigate();


  // Auto slide (optional but professional)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      {/* Background Video */}
     <video
  className="hero-video"
  src={heroVideo}
  autoPlay
  muted
  loop
  playsInline
/>

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Navbar */}
      <nav className="navbar">
        {/* <img src="logo.png" alt="" /> */}
        <div className="logo">Lynkit.</div>

       <ul className="nav-links">
  <li>Home</li>
  <li >Products</li>
  <li >For Enterprise</li>
  <li >Company</li>
  <li >Knowledge Bank</li>
  <li >API</li>
  <li >Patents</li>
</ul>



        <button className="contact-btn">Contact Us</button>
      </nav>

      {/* Announcement Link */}
<div className="hero-announcement">
  <a
    href="https://www.business-standard.com/content/press-releases-ani/lynkit-secures-second-patent-for-its-proprietary-delivery-assistance-system-and-method-125091300337_1.html"
    target="_blank"
    className="announcement-link"
    onClick={(e) => e.currentTarget.classList.add("active")}
  >
    Lynkit Secures Second Patent for Route and Load optimisation Solution
  </a>
</div>

      {/* Hero Content */}
      <div className="hero-content">
        <h1>
          {slide.title.split("\n").map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
        </h1>
        <p>{slide.description}</p>
      </div>

      {/* Slider Dots */}
      <div className="slider-dots">
        {heroSlides.map((_, index) => (
          <span
            key={index}
            className={activeSlide === index ? "active" : ""}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
