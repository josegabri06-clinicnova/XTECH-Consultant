import { HotelPaper, ClinicPaper, RestaurantPaper } from './scenes';

// Portada: los tres "papeles" con los que trabajan hoy nuestros clientes. La historia de scroll
// que viene justo después los convierte, uno a uno, en su sistema.
export default function HeroPapers() {
  return (
    <figure className="hero-papers">
      <div className="hero-papers-stack">
      <div className="hero-paper hp-hotel" aria-hidden="true">
        <HotelPaper />
      </div>
      <div className="hero-paper hp-clinic" aria-hidden="true">
        <ClinicPaper />
      </div>
      <div className="hero-paper hp-rest" aria-hidden="true">
        <RestaurantPaper />
      </div>
      </div>
      <figcaption className="hero-papers-caption">
        Un libro de reservas, una agenda y una comanda. Desliza para ver en qué se convierten.
      </figcaption>
    </figure>
  );
}
