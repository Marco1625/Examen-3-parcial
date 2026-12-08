import { useEffect, useState } from "react";
import { getAvailableOffers, Offer } from "../services/offers.service";

export function AvailableOffersSection() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadOffers = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getAvailableOffers();
        if (active) {
          setOffers(data);
        }
      } catch {
        if (active) {
          setError("No se pudieron cargar los cupones disponibles.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadOffers();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section aria-label="Cupones disponibles">
      <h2>Cupones disponibles</h2>

      {loading && <p>Cargando cupones...</p>}

      {!loading && error && <p role="alert">{error}</p>}

      {!loading && !error && offers.length === 0 && (
        <p>No hay cupones disponibles</p>
      )}

      {!loading && !error && offers.length > 0 && (
        <ul>
          {offers.map((offer) => (
            <li key={offer.id}>
              <strong>{offer.name}</strong> — Código: <span>{offer.code}</span> —{" "}
              <span>{offer.discountPercentage}%</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
