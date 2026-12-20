import './HomeIntroduction.css';

export default function HomeIntroduction() {
  return (
    <section id="home-introduction-wrapper" className="info-block" aria-labelledby="home-title">
      <div className="intro-flex">
        <img
          className="author-img"
          alt="Gordon Huynh"
          src="/home-introduction/Author 1.png"
        />
        <div className="intro-content">
          <h1 id="home-title" className="intro-title">Hi, I’m Gordon Huynh</h1>
          <p className="intro-summary">
            I build clear, useful products across software, data, and machine learning.
          </p>
          <div className="social-medias">
            <a
              className="icon-link"
              target="_blank"
              rel="noreferrer"
              href="https://www.linkedin.com/in/gordon-huynh-uw/"
            >
              <img
                className="icon-img"
                alt="Linkedin logo"
                src="/home-introduction/LinkedIn-Symbole 1.png"
              />
            </a>
            <a
              className="icon-link"
              target="_blank"
              rel="noreferrer"
              href="https://github.com/CodeOfGordon?tab=repositories"
            >
              <img
                className="icon-img icon-img--invert-at-night"
                alt="Github logo"
                src="/home-introduction/GitHub_Invertocat_Logo 1.png"
              />
            </a>
            <a
              className="resume-wrapper"
              target="_blank"
              rel="noreferrer"
              href="https://drive.google.com/file/d/109ZBAW0FoRH3VPw5kNl8a5oYXqPh3ZEb/view?usp=sharing"
            >
              Resume
            </a>
            <a
              className="icon-link"
              target="_blank"
              rel="noreferrer"
              href="https://www.figma.com/design/X13oHDNL1fgeMo7je4vSjJ/Personal-website?node-id=1-6&m=dev&t=HMH7n7xwRNnZRUGp-1"
            >
              <img
                className="icon-img"
                alt="Figma logo"
                src="/home-introduction/figma_logo.png"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
