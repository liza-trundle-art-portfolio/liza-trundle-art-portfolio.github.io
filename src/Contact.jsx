import withPainting from './about/with-painting.jpg'
import graduation from './about/graduation.jpg'

const EMAIL = 'lizatrundle@gmail.com'

export default function Contact() {
  return (
    <section className="contact">
      <svg className="flourish" viewBox="0 0 240 24" aria-hidden="true">
        <path id="swirl" d="M4 12 C40 12 62 12 80 10 C96 8 108 2 112 8 C115 13 108 18 103 15 C99 12 102 8 106 9 M80 10 C92 14 104 24 120 12" />
        <use href="#swirl" transform="matrix(-1 0 0 1 240 0)" />
      </svg>
      <p>
        Currently living and working in NYC as a full-time software engineer, and
        making art whenever I can find the time!
        <br />
        University of Virginia Class of 2024
      </p>
      <p>
        This website is a portfolio space for the art I have made over the years. I
        have been drawing and painting my entire life and love when I get the chance
        to share my creations.
      </p>
      <p>
        None of the artwork here is listed for sale, but I am open to selling, so
        please feel free to reach out! I also do commissions. :)
      </p>
      <dl className="links">
        {EMAIL && (
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
          </div>
        )}
        <div>
          <dt>Art Instagram</dt>
          <dd><a href="https://instagram.com/lizas_art">@lizas_art</a></dd>
        </div>
      </dl>
      <div className="photos">
        <img src={graduation} alt="Liza in a graduation gown at the University of Virginia" width="1200" height="1182" />
        <img src={withPainting} alt="Liza as a child holding one of their paintings" width="1195" height="1161" />
      </div>
    </section>
  )
}
