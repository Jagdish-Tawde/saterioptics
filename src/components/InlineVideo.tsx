export function InlineVideo({ src, poster, title, caption }: { src: string; poster?: string; title: string; caption: string }) {
  return <figure className="inline-video editorial-photo">
    <video controls playsInline preload="metadata" poster={poster} aria-label={title}>
      <source src={src} type="video/mp4" />
      Your browser does not support embedded video. You can still visit the shop in person.
    </video>
    <figcaption>{caption}</figcaption>
  </figure>
}
