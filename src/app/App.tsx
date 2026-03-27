import { useState } from 'react';
import { SearchSection } from './components/SearchSection';
import { FlightResults } from './components/FlightResults';
import { BookingModal } from './components/BookingModal';
import { Flight } from './components/FlightCard';
import { Plane } from 'lucide-react';

// Mock flight data generator
const generateMockFlights = (
  origin: string,
  destination: string,
  date: string
): Flight[] => {
  const airlines = [
    { name: 'Turkish Airlines', code: 'THY' },
    { name: 'Pegasus Airlines', code: 'PGS' },
    { name: 'AnadoluJet', code: 'AJT' },
  ];

  const basePrice = 150;
  const flights: Flight[] = [];

  airlines.forEach((airline, index) => {
    const departureHour = 8 + index * 3;
    const arrivalHour = departureHour + 2;
    const price = basePrice + Math.floor(Math.random() * 150);

    flights.push({
      id: `${airline.code}-${index}`,
      airline: airline.name,
      airlineLogo: airline.code,
      origin,
      destination,
      departureTime: `${departureHour.toString().padStart(2, '0')}:00`,
      arrivalTime: `${arrivalHour.toString().padStart(2, '0')}:00`,
      duration: '2h 00m',
      price,
      date,
    });
  });

  // Add some evening flights
  airlines.slice(0, 2).forEach((airline, index) => {
    const departureHour = 16 + index * 2;
    const arrivalHour = departureHour + 2;
    const price = basePrice + Math.floor(Math.random() * 100) + 50;

    flights.push({
      id: `${airline.code}-evening-${index}`,
      airline: airline.name,
      airlineLogo: airline.code,
      origin,
      destination,
      departureTime: `${departureHour.toString().padStart(2, '0')}:30`,
      arrivalTime: `${arrivalHour.toString().padStart(2, '0')}:30`,
      duration: '2h 00m',
      price,
      date,
    });
  });

  return flights;
};

export default function App() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSearched, setIsSearched] = useState(false);

  const handleSearch = (origin: string, destination: string, departureDate: string, returnDate: string | null, tripType: 'oneWay' | 'roundTrip') => {
    const mockFlights = generateMockFlights(origin, destination, departureDate);
    setFlights(mockFlights);
    setIsSearched(true);
  };

  const handleSelectFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0056D2] to-[#0066E8] rounded-lg flex items-center justify-center">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl text-gray-900">FlightBooker</h1>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <SearchSection onSearch={handleSearch} />

      {/* Flight Results */}
      <FlightResults
        flights={flights}
        onSelectFlight={handleSelectFlight}
        isSearched={isSearched}
      />

      {/* Booking Modal */}
      <BookingModal
        flight={selectedFlight}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="mb-4">Hakkımızda</h3>
              <p className="text-gray-400 text-sm">
                Dünya çapında uçuş bulmak ve rezerve etmek için güvenilir ortağınız.
                Fiyatları karşılaştırın ve yolculuğunuz için en iyi seçeneği seçin.
              </p>
            </div>
            <div>
              <h3 className="mb-4">Hızlı Bağlantılar</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Hakkımızda</li>
                <li>İletişim</li>
                <li>Şartlar ve Koşullar</li>
                <li>Gizlilik Politikası</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4">İletişim</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>E-posta: info@flightbooker.com</li>
                <li>Telefon: +90 212 XXX XX XX</li>
                <li>Destek: 7/24 Hizmet</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2026 FlightBooker. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>
    </div>
  );
}