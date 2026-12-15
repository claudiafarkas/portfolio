import { profile } from "../data";
import { Cloud } from "./Plants";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <Cloud className="cloud-hello" />
      <Cloud />

      <p className="monogram">CF</p>

      <div className="hero-center">
        <h1>
          <span className="hello">Hello, </span>
          <span className="name">I’m Claudia!</span>
        </h1>
        <p className="lede">
          M.Sc. Computer Science, Artificial Intelligence
          <br />
          Lassonde School of Engineering,
          <br className="narrow" /> York University.
          <br />
          Data analyst and engineer.
        </p>
        <p className="blurb">{profile.blurb}</p>
      </div>

      <a className="cue" href="#projects">
        <span>Get to know me</span>
        <svg width="18" height="28" viewBox="0 0 18 28" aria-hidden="true">
          <path
            d="M9 2 V22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M3 17 L9 24 L15 17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </a>
    </section>
  );
}
