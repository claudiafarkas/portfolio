import { profile } from "../data";
import { PottedPlant } from "./Plants";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <div className="hello-block">
          <h2>Say hello</h2>
          <address>
            <span className="contact-line">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span className="note">(preferred)</span>
            </span>
            <span className="contact-line">
              <a href={profile.phoneHref}>{profile.phone}</a>
              <span className="note">please leave voicemail</span>
            </span>
            <span className="socials">
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={profile.x} target="_blank" rel="noreferrer">
                X
              </a>
            </span>
          </address>
          <p className="languages">Toronto based</p>
          <p className="languages">Languages · {profile.languages.join(" · ")}</p>
        </div>
        <div className="offhours">
          <PottedPlant />
          <h3>{profile.awayTitle}</h3>
          <ul>
            {profile.away.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
