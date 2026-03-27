import { useState } from 'react';
import { Calendar, Plane, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Input } from './ui/input';

interface SearchSectionProps {
  onSearch: (origin: string, destination: string, departureDate: string, returnDate: string | null, tripType: 'oneWay' | 'roundTrip') => void;
}

const cities = [
  { code: 'IST', name: 'İstanbul' },
  { code: 'ANK', name: 'Ankara' },
  { code: 'IZM', name: 'İzmir' },
  { code: 'ADA', name: 'Adana' },
  { code: 'AYT', name: 'Antalya' },
  { code: 'ESB', name: 'Esenboğa' },
];

export function SearchSection({ onSearch }: SearchSectionProps) {
  const [tripType, setTripType] = useState<'oneWay' | 'roundTrip'>('oneWay');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  const handleSearch = () => {
    if (origin && destination && departureDate) {
      if (tripType === 'roundTrip' && !returnDate) {
        return; // Don't search if round trip is selected but no return date
      }
      onSearch(origin, destination, departureDate, tripType === 'roundTrip' ? returnDate : null, tripType);
    }
  };

  return (
    <div className="relative bg-gradient-to-br from-[#0056D2] via-[#0066E8] to-[#0056D2] text-white py-20 px-4 md:px-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10">
          <Plane className="w-24 h-24 rotate-45" />
        </div>
        <div className="absolute bottom-10 right-20">
          <Plane className="w-32 h-32 -rotate-12" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl mb-4">Keşfetmeye Hazır Mısın?</h1>
          <p className="text-lg text-white/90">
            En uygun uçak biletlerini hemen bul ve rezerve et.
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8">
          {/* Trip Type Selection */}
          <div className="mb-6">
            <RadioGroup
              value={tripType}
              onValueChange={(value) => setTripType(value as 'oneWay' | 'roundTrip')}
              className="flex gap-6"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="oneWay" id="oneWay" />
                <Label
                  htmlFor="oneWay"
                  className="text-gray-900 cursor-pointer"
                >
                  Tek Yön
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="roundTrip" id="roundTrip" />
                <Label
                  htmlFor="roundTrip"
                  className="text-gray-900 cursor-pointer"
                >
                  Gidiş - Dönüş
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            {/* Origin */}
            <div className="space-y-2">
              <Label htmlFor="origin" className="text-gray-700">
                Nereden
              </Label>
              <Select value={origin} onValueChange={setOrigin}>
                <SelectTrigger
                  id="origin"
                  className="w-full border-gray-300 text-gray-900"
                >
                  <SelectValue placeholder="Şehir seçin" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city.code} value={city.code}>
                      {city.name} ({city.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Destination */}
            <div className="space-y-2">
              <Label htmlFor="destination" className="text-gray-700">
                Nereye
              </Label>
              <Select value={destination} onValueChange={setDestination}>
                <SelectTrigger
                  id="destination"
                  className="w-full border-gray-300 text-gray-900"
                >
                  <SelectValue placeholder="Şehir seçin" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city.code} value={city.code}>
                      {city.name} ({city.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Departure Date */}
            <div className="space-y-2">
              <Label htmlFor="departureDate" className="text-gray-700">
                Gidiş Tarihi
              </Label>
              <div className="relative">
                <Input
                  id="departureDate"
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full border-gray-300 text-gray-900 pr-10"
                  min={new Date().toISOString().split('T')[0]}
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Return Date */}
            <div className="space-y-2">
              <Label 
                htmlFor="returnDate" 
                className={tripType === 'oneWay' ? 'text-gray-400' : 'text-gray-700'}
              >
                Dönüş Tarihi
              </Label>
              <div className="relative">
                <Input
                  id="returnDate"
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className={`w-full pr-10 ${
                    tripType === 'oneWay'
                      ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                      : 'border-gray-300 text-gray-900'
                  }`}
                  min={departureDate || new Date().toISOString().split('T')[0]}
                  disabled={tripType === 'oneWay'}
                />
                <Calendar className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none ${
                  tripType === 'oneWay' ? 'text-gray-300' : 'text-gray-400'
                }`} />
              </div>
            </div>

            {/* Search Button */}
            <Button
              onClick={handleSearch}
              className="bg-[#0056D2] hover:bg-[#0046B2] text-white h-11 gap-2"
              disabled={!origin || !destination || !departureDate || (tripType === 'roundTrip' && !returnDate)}
            >
              <Search className="w-5 h-5" />
              Uçuş Ara
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}