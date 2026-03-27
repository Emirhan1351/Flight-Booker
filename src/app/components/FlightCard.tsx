import { Plane, Clock, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  date: string;
}

interface FlightCardProps {
  flight: Flight;
  onSelect: (flight: Flight) => void;
}

export function FlightCard({ flight, onSelect }: FlightCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Airline Info */}
          <div className="md:col-span-3 flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
              <Plane className="w-6 h-6 text-[#0056D2]" />
            </div>
            <div>
              <p className="text-gray-900">{flight.airline}</p>
              <p className="text-sm text-gray-500">Ekonomi</p>
            </div>
          </div>

          {/* Flight Details */}
          <div className="md:col-span-6">
            <div className="flex items-center justify-between gap-4">
              {/* Departure */}
              <div className="text-center">
                <p className="text-2xl text-gray-900">
                  {flight.departureTime}
                </p>
                <p className="text-sm text-gray-500 mt-1">{flight.origin}</p>
              </div>

              {/* Arrow & Duration */}
              <div className="flex-1 flex flex-col items-center">
                <div className="flex items-center gap-2 text-gray-400">
                  <div className="h-px bg-gray-300 flex-1"></div>
                  <ArrowRight className="w-5 h-5" />
                  <div className="h-px bg-gray-300 flex-1"></div>
                </div>
                <div className="flex items-center gap-1 mt-2 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{flight.duration}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">Direkt</p>
              </div>

              {/* Arrival */}
              <div className="text-center">
                <p className="text-2xl text-gray-900">{flight.arrivalTime}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {flight.destination}
                </p>
              </div>
            </div>
          </div>

          {/* Price & Action */}
          <div className="md:col-span-3 flex flex-col items-end gap-3">
            <div className="text-right">
              <p className="text-3xl text-[#0056D2]">
                ₺{flight.price}
              </p>
              <p className="text-sm text-gray-500">kişi başı</p>
            </div>
            <Button
              onClick={() => onSelect(flight)}
              className="bg-[#0056D2] hover:bg-[#0046B2] text-white w-full md:w-auto"
            >
              Uçuşu Seç
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}