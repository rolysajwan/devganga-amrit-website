import './DevGangaLogoAnimation.css'

const base = import.meta.env.BASE_URL

/** A restrained reveal of the official DevGanga Amrit monogram. */
export default function DevGangaLogoAnimation() {
  return (
    <div className="dga-logo-reveal" aria-label="DevGanga Amrit">
      <img
        className="dga-logo-reveal__image"
        src={`${base}images/devganga-logo-official.png`}
        width={1536}
        height={1536}
        alt="DevGanga Amrit official logo"
        decoding="async"
      />
    </div>
  )
}
