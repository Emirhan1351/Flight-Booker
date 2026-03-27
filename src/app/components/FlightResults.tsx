import { FlightCard, Flight } from './FlightCard';
import { Plane } from 'lucide-react';

interface FlightResultsProps {
  flights: Flight[];
  onSelectFlight: (flight: Flight) => void;
  isSearched: boolean;
}

export function FlightResults({
  flights,
  onSelectFlight,
  isSearched,
}: FlightResultsProps) {
  if (!isSearched) {
    return (
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div className="text-center text-gray-500">
          <Plane className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-lg">
            Mevcut uçuşları görmek için arama yapın
          </p>
        </div>
      </div>
    );
  }

  if (flights.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div className="text-center text-gray-500">
          <Plane className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-lg">Aramanız için uçuş bulunamadı</p>
          <p className="text-sm mt-2">
            Arama kriterlerinizi değiştirmeyi deneyin
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-900">
          Mevcut Uçuşlar
        </h2>
        <p className="text-gray-600 mt-1">
          {flights.length} uçuş bulundu
        </p>
      </div>

      <div className="space-y-4">
        {flights.map((flight) => (
          <FlightCard
            key={flight.id}
            flight={flight}
            onSelect={onSelectFlight}
          />
        ))}
      </div>
    </div>
  );
}