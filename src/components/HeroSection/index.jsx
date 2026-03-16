import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Header from "../Header";
import "./index.css";

gsap.registerPlugin(ScrollTrigger);

const bottleColorsList = [
  "black",
  "white",
  "navy",
  "darkgreen",
  "maroon",
  "skyblue",
  "beige",
  "grey",
];

function HeroSection() {
  const [bottleColor, setBottleColor] = useState("black");
  const sectionRef = useRef(null);

  const onClickOrderNow = () => {
    window.location.href = "/order";
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".bg",
        { scale: 4, transformOrigin: "top center" },
        { scale: 1, duration: 2.5 },
      );

      gsap.from(".hero-content", {
        opacity: 0,
        y: 100,
        stagger: 0.3,
        delay: 1,
        duration: 1.5,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "20vh top",
          end: "top -100%",
          scrub: true,
        },
      });

      tl.to(
        ".hero-content",
        {
          y: -100,
          opacity: 0,
        },
        0,
      );

      tl.to(
        ".bottle",
        {
          bottom: "10%",
          scale: 1,
          rotation: 20,
          duration: 1,
        },
        0,
      );

      tl.to(
        ".color-options",
        {
          bottom: "10%",
          scale: 1,
          duration: 0.5,
        },
        0.5,
      );
    }, sectionRef);

    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top -100%",
        end: "top -200%",
        scrub: true,
      },
    });

    tl2.to(
      ".color-options",
      {
        opacity: 0,
      },
      0,
    );

    tl2.to(
      ".bottle",
      {
        x: 300,
        rotation: 0,
      },
      0,
    );

    tl2.to(
      ".info-section",
      {
        opacity: 1,
        y: 0,
      },
      0.2,
    );

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hero">
      <div className="bg"></div>
      <div className="overlay"></div>

      <Header />

      <div className="hero-content">
        <h1>Hydration, Anytime, Anywhere</h1>
        <p>
          Stay refreshed with our primium water bottles designed for durability,
          style, and sustainability.
        </p>
        <button
          type="button"
          className="order-now-btn"
          onClick={onClickOrderNow}
        >
          Order Now
        </button>
      </div>

      <div className="bottle-section">
        <img
          src={`/assets/bottles/${bottleColor}.png`}
          alt="Water Bottle"
          className="bottle"
        />
        <ul className="color-options">
          {bottleColorsList.map((color) => (
            <li
              key={color}
              className={`bottle-color ${color === bottleColor ? "active" : ""}`}
              style={{ backgroundColor: color }}
              onClick={() => {
                setBottleColor(color);
              }}
            ></li>
          ))}
        </ul>
      </div>

      <div className="info-section">
        <h2>Elevate Your Hydration Game</h2>
        <p>
          Meet the Premium Steel Water Bottle, crafted for style, durability,
          and sustainability. With its sleek design and double-wall insulation,
          it keeps your drinks cold for 24 hours and hot for 12 hours. Made from
          high-quality stainless steel, it's BPA-free and eco-friendly. Whether
          you're at the gym, office, or outdoors, this bottle is your perfect
          hydration companion. Choose from a variety of colors to match your
          style and make a statement while staying refreshed.
        </p>
      </div>
    </section>
  );
}

export default HeroSection;
