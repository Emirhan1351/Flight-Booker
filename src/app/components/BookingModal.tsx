import { useState } from 'react';
import { X, Download, Printer, Check } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Flight } from './FlightCard';

interface BookingModalProps {
  flight: Flight | null;
  isOpen: boolean;
  onClose: () => void;
}

interface PassengerData {
  name: string;
  surname: string;
  tcNo: string;
  phone: string;
  email: string;
}

export function BookingModal({ flight, isOpen, onClose }: BookingModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [passengerData, setPassengerData] = useState<PassengerData>({
    name: '',
    surname: '',
    tcNo: '',
    phone: '',
    email: '',
  });

  const handleInputChange = (field: keyof PassengerData, value: string) => {
    setPassengerData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Verileri Hazırla
    const reservationData = {
      flightId: flight?.id,
      airline: flight?.airline,
      origin: flight?.origin,
      destination: flight?.destination,
      date: flight?.date,
      price: flight?.price,
      passenger: {
        name: passengerData.name,
        surname: passengerData.surname,
        tcNo: passengerData.tcNo,
        phone: passengerData.phone,
        email: passengerData.email
      }
    };

    try {
      // DİKKAT: Burası artık 5000 oldu! (Eskiden 3000 yazıyordu)
      const response = await fetch('http://127.0.0.1:4000/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reservationData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Başarılı:', result);
        setIsSubmitted(true); // Yeşil tik ekranı
      } else {
        alert("Hata: Backend'e ulaşıldı ama kayıt yapılamadı.");
      }
    } catch (error) {
      console.error('Hata:', error);
      // Yeni hata mesajımız bu olmalı:
      alert("Hata: Frontend 5000 portuna bağlanamıyor. Sayfayı yenileyip tekrar dene.");
    }
  };
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    window.print();
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setPassengerData({
      name: '',
      surname: '',
      tcNo: '',
      phone: '',
      email: '',
    });
    onClose();
  };

  if (!flight) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl text-gray-900">
                Rezervasyonunuzu Tamamlayın
              </DialogTitle>
              <DialogDescription className="text-sm text-gray-500">
                Rezervasyonunuzu tamamlamak için lütfen yolcu bilgilerini doldurun.
              </DialogDescription>
            </DialogHeader>

            {/* Flight Summary */}
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="text-gray-900 mb-3">Uçuş Detayları</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Havayolu</p>
                  <p className="text-gray-900">{flight.airline}</p>
                </div>
                <div>
                  <p className="text-gray-500">Tarih</p>
                  <p className="text-gray-900">{flight.date}</p>
                </div>
                <div>
                  <p className="text-gray-500">Güzergah</p>
                  <p className="text-gray-900">
                    {flight.origin} → {flight.destination}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Kalkış</p>
                  <p className="text-gray-900">{flight.departureTime}</p>
                </div>
                <div>
                  <p className="text-gray-500">Varış</p>
                  <p className="text-gray-900">{flight.arrivalTime}</p>
                </div>
                <div>
                  <p className="text-gray-500">Fiyat</p>
                  <p className="text-[#0056D2] text-lg">
                    ₺{flight.price}
                  </p>
                </div>
              </div>
            </div>

            {/* Passenger Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Ad *</Label>
                  <Input
                    id="name"
                    required
                    value={passengerData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Adınızı girin"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="surname">Soyad *</Label>
                  <Input
                    id="surname"
                    required
                    value={passengerData.surname}
                    onChange={(e) =>
                      handleInputChange('surname', e.target.value)
                    }
                    placeholder="Soyadınızı girin"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tcNo">TC Kimlik No *</Label>
                <Input
                  id="tcNo"
                  required
                  maxLength={11}
                  value={passengerData.tcNo}
                  onChange={(e) => handleInputChange('tcNo', e.target.value)}
                  placeholder="11 haneli kimlik numarası"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Telefon Numarası *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={passengerData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+90 5XX XXX XX XX"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-posta Adresi *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={passengerData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="eposta@ornek.com"
                />
              </div>

              <DialogFooter className="gap-2 sm:gap-0 mt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClose}
                  className="w-full sm:w-auto"
                >
                  İptal
                </Button>
                <Button
                  type="submit"
                  className="bg-[#0056D2] hover:bg-[#0046B2] text-white w-full sm:w-auto"
                >
                  Rezervasyonu Tamamla
                </Button>
              </DialogFooter>
            </form>
          </>
        ) : (
          <>
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl text-gray-900 mb-2">
                Rezervasyon Onaylandı!
              </h2>
              <p className="text-gray-600 mb-6">
                Rezervasyonunuz başarıyla tamamlandı
              </p>

              
              <div className="bg-gray-50 rounded-lg p-6 text-left mb-6">
                <h3 className="text-gray-900 mb-4">
                  Rezervasyon Detayları
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Yolcu:</span>
                    <span className="text-gray-900">
                      {passengerData.name} {passengerData.surname}
                    </span>
                  </div>
                  

    <div className="flex justify-between">
      <span className="text-gray-500">TC Kimlik No:</span>
      <span className="text-gray-900">{passengerData.tcNo}</span>
    </div>
    <div className="flex justify-between">
      <span className="text-gray-500">Telefon:</span>
      <span className="text-gray-900">{passengerData.phone}</span>
    </div>
    <div className="flex justify-between">
      <span className="text-gray-500">E-posta:</span>
      <span className="text-gray-900">{passengerData.email}</span>
    </div>

   
                  
                  
                  
                  
                  
                  
                  
                  <div className="flex justify-between">
                    <span className="text-gray-500">Uçuş:</span>
                    <span className="text-gray-900">
                      {flight.origin} → {flight.destination}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Tarih:</span>
                    <span className="text-gray-900">{flight.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Kalkış:</span>
                    <span className="text-gray-900">{flight.departureTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Rezervasyon Referansı:</span>
                    <span className="text-gray-900">
                      {Math.random().toString(36).substring(2, 8).toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={handlePrint}
                  variant="outline"
                  className="flex-1 gap-2"
                >
                  <Printer className="w-4 h-4" />
                  Bilet Yazdır
                </Button>
                <Button
                  onClick={handleDownload}
                  variant="outline"
                  className="flex-1 gap-2"
                >
                  <Download className="w-4 h-4" />
                  PDF İndir
                </Button>
              </div>
            </div>

            <DialogFooter>
              <Button
                onClick={handleClose}
                className="bg-[#0056D2] hover:bg-[#0046B2] text-white w-full"
              >
                Kapat
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}