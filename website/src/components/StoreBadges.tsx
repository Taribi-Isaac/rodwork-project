import { STORE } from '../lib/site'

type Props = {
  className?: string
}

export default function StoreBadges({ className = '' }: Props) {
  return (
    <div className={`store-badges ${className}`.trim()}>
      <a
        href={STORE.playUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get Rodwork on Google Play"
      >
        <img
          src="/badges/google-play.png"
          alt="Get it on Google Play"
          width={180}
          height={54}
          loading="lazy"
        />
      </a>
      <a
        href={STORE.appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download Rodwork on the App Store"
      >
        <img
          src="/badges/app-store.png"
          alt="Download on the App Store"
          width={180}
          height={54}
          loading="lazy"
        />
      </a>
    </div>
  )
}
