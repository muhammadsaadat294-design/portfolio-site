import { Navigation } from "@/components/Navigation";
import { Icon } from "@/components/Icon";
import { CvLink } from "@/components/CvLink";
import { Education } from "@/components/Education";
import { Workstation } from "@/components/Workstation";
import { ContactForm } from "@/components/ContactForm";
import { contact, experience, fullName, profile, skills, socials } from "@/data/portfolio";

const month = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });

function JobDate({ value }: { value: string }) {
  return <time dateTime={value}>{month.format(new Date(value + "-01"))}</time>;
}

function Header() {
  return (
    <header>
      <a className="skip" href="#main">Skip to content</a>
      <div className="container bar">
        <a className="logo" href="#intro" aria-label={`MS — ${fullName}, back to top`}>
          <span>&lt;</span>MS<span>/&gt;</span>
        </a>
        <Navigation />
      </div>
    </header>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" tabIndex={-1}>
      <h2 id="skills-title">Technical <span>skills</span></h2>
      <dl className="grid">
        {skills.map(item => (
          <div className="skill" key={item.name}>
            <dt>
              <span className="tile"><Icon name={item.icon} size={25} /></span>
              {item.name}
            </dt>
            <dd>{item.details}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" tabIndex={-1}>
      <h2 id="experience-title">Work <span>experience</span></h2>
      <ol className="jobs">
        {experience.map(job => (
          <li key={job.start}>
            <div className="dates">
              <JobDate value={job.start} /> – {job.end ? <JobDate value={job.end} /> : "Present"}
            </div>
            <div>
              <h3>{job.title}</h3>
              <p className="company">{job.company}{job.location && <span> · {job.location}</span>}</p>
              <p>{job.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div>
      <h2 id="contact-title">Get in <span>touch</span></h2>
      <address>
        {[...contact, ...socials].map(link => {
          const external = link.href.startsWith("https:");
          return (
            <a key={link.icon} href={link.href} target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}>
              <span className="tile"><Icon name={link.icon} size={24} /></span>
              <span>
                <strong>{link.label}</strong>
                <span className="value">{link.text}</span>
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </span>
              <Icon name={external ? "external" : "right"} />
            </a>
          );
        })}
      </address>
      </div>
      <ContactForm directDelivery={Boolean(process.env.RESEND_API_KEY?.trim())} />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="container" id="main" tabIndex={-1}>
        <section id="intro" aria-labelledby="name" tabIndex={-1}>
          <div className="lead">
            <p className="location"><Icon name="pin" size={18} /> {profile.location}</p>
            <h1 id="name">{profile.firstName} <span>{profile.lastName}</span></h1>
            <p className="headline">{profile.role} <span>·</span> {profile.focus}</p>
            <p className="intro-text">{profile.intro}</p>
            <div className="actions">
              <a className="button primary" href="#contact">Get in touch <Icon name="right" /></a>
              <CvLink />
            </div>
          </div>
          <Workstation />
        </section>
        <Education />
        <Skills />
        <Experience />
        <section id="cv" aria-labelledby="cv-title" tabIndex={-1}>
          <div className="document">
            <span className="tile"><Icon name="file" size={28} /></span>
            <div>
              <h2 id="cv-title">Curriculum vitae</h2>
              <p>{fullName} · PDF</p>
            </div>
          </div>
          <div className="actions"><CvLink view /><CvLink /></div>
        </section>
        <Contact />
      </main>
      <footer>
        <div className="container">
          <span>© {fullName}</span>
          <a href="#intro">Back to top <Icon name="up" size={17} /></a>
        </div>
      </footer>
    </>
  );
}
