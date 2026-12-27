// Escena grabada (public/video): foto fija + vídeo en bucle. El vídeo no tiene src hasta que
// lib/director-lite.js lo necesita, así que en ordenador no se descarga.
export default function LoopVideo({ name, eager = false }) {
  return (
    <div className="loop" aria-hidden="true">
      <picture>
        <source media="(min-aspect-ratio: 1/1)" srcSet={`/video/${name}-h.webp`} />
        <img src={`/video/${name}-v.webp`} alt="" width="1080" height="1920" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </picture>
      <video data-loop={name} muted loop playsInline preload="none" tabIndex={-1} disablePictureInPicture />
    </div>
  );
}
