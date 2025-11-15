import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Wrench, Plus, X, Printer, History, Car } from 'lucide-react';
import InvoicePreview from '@/components/InvoicePreview';

export default function HomePage() {
  const navigate = useNavigate();
  const [showPreview, setShowPreview] = useState(false);
  
  // Customer and Vehicle Info
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [vehicleBrand, setVehicleBrand] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleYear, setVehicleYear] = useState('');
  const [vehicleKm, setVehicleKm] = useState('');
  
  // Service List
  const [services, setServices] = useState([]);
  const [currentService, setCurrentService] = useState({ name: '', price: '' });
  
  // Total
  const [total, setTotal] = useState(0);

  // Calculate total whenever services change
  useEffect(() => {
    const sum = services.reduce((acc, service) => acc + parseFloat(service.price || 0), 0);
    setTotal(sum);
  }, [services]);

  // Add service to list
  const handleAddService = () => {
    if (!currentService.name.trim() || !currentService.price) {
      toast.error('Lütfen hizmet adı ve fiyat giriniz');
      return;
    }
    
    if (parseFloat(currentService.price) <= 0) {
      toast.error('Fiyat 0\'dan büyük olmalıdır');
      return;
    }
    
    setServices([...services, { 
      id: Date.now(), 
      name: currentService.name, 
      price: parseFloat(currentService.price) 
    }]);
    setCurrentService({ name: '', price: '' });
    toast.success('Hizmet eklendi');
  };

  // Remove service from list
  const handleRemoveService = (id) => {
    setServices(services.filter(service => service.id !== id));
    toast.info('Hizmet silindi');
  };

  // Save and Print
  const handleSaveAndPrint = () => {
    // Validation
    if (!customerName.trim()) {
      toast.error('Müşteri adı giriniz');
      return;
    }
    if (!vehiclePlate.trim()) {
      toast.error('Araç plakası giriniz');
      return;
    }
    if (services.length === 0) {
      toast.error('En az bir hizmet ekleyiniz');
      return;
    }

    // Create invoice object
    const invoice = {
      id: `INV-${Date.now()}`,
      date: new Date().toISOString(),
      customer: {
        name: customerName,
        phone: customerPhone
      },
      vehicle: {
        plate: vehiclePlate.toUpperCase(),
        brand: vehicleBrand,
        model: vehicleModel,
        year: vehicleYear,
        km: vehicleKm
      },
      services: services,
      total: total
    };

    // Save to Local Storage
    try {
      const existingInvoices = JSON.parse(localStorage.getItem('invoices') || '[]');
      existingInvoices.push(invoice);
      localStorage.setItem('invoices', JSON.stringify(existingInvoices));
      
      toast.success('Fiş kaydedildi!');
      
      // Show preview then print
      setShowPreview(true);
      
      // Small delay before print to ensure render
      setTimeout(() => {
        window.print();
      }, 500);
      
    } catch (error) {
      toast.error('Kayıt hatası: ' + error.message);
    }
  };

  // Reset form
  const handleReset = () => {
    setCustomerName('');
    setCustomerPhone('');
    setVehiclePlate('');
    setVehicleBrand('');
    setVehicleModel('');
    setVehicleYear('');
    setVehicleKm('');
    setServices([]);
    setCurrentService({ name: '', price: '' });
    setShowPreview(false);
    toast.info('Form temizlendi');
  };

  const invoiceData = {
    id: `INV-${Date.now()}`,
    date: new Date().toISOString(),
    customer: {
      name: customerName,
      phone: customerPhone
    },
    vehicle: {
      plate: vehiclePlate.toUpperCase(),
      brand: vehicleBrand,
      model: vehicleModel,
      year: vehicleYear,
      km: vehicleKm
    },
    services: services,
    total: total
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header - Hide on print */}
      <header className="no-print border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Oto Servis Fişi</h1>
                <p className="text-sm text-muted-foreground">Araç Bakım ve Onarım</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              onClick={() => navigate('/history')}
              className="gap-2"
            >
              <History className="w-4 h-4" />
              Geçmiş Fişler
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Form - Hide on print when preview is shown */}
        <div className={showPreview ? 'no-print' : ''}>
          <div className="grid gap-6">
            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                    <Car className="w-4 h-4 text-primary" />
                  </div>
                  Müşteri Bilgileri
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="customerName">Müşteri Adı Soyadı *</Label>
                    <Input
                      id="customerName"
                      placeholder="Örn: Ahmet Yılmaz"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customerPhone">Telefon</Label>
                    <Input
                      id="customerPhone"
                      type="tel"
                      placeholder="0555 123 45 67"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Vehicle Information */}
            <Card>
              <CardHeader>
                <CardTitle>Araç Bilgileri</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vehiclePlate">Araç Plakası *</Label>
                    <Input
                      id="vehiclePlate"
                      placeholder="34 ABC 123"
                      value={vehiclePlate}
                      onChange={(e) => setVehiclePlate(e.target.value.toUpperCase())}
                      className="font-semibold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicleBrand">Marka</Label>
                    <Input
                      id="vehicleBrand"
                      placeholder="Örn: Toyota"
                      value={vehicleBrand}
                      onChange={(e) => setVehicleBrand(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicleModel">Model</Label>
                    <Input
                      id="vehicleModel"
                      placeholder="Örn: Corolla"
                      value={vehicleModel}
                      onChange={(e) => setVehicleModel(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicleYear">Model Yılı</Label>
                    <Input
                      id="vehicleYear"
                      type="number"
                      placeholder="2020"
                      value={vehicleYear}
                      onChange={(e) => setVehicleYear(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="vehicleKm">Kilometre (KM)</Label>
                    <Input
                      id="vehicleKm"
                      type="number"
                      placeholder="50000"
                      value={vehicleKm}
                      onChange={(e) => setVehicleKm(e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Services */}
            <Card>
              <CardHeader>
                <CardTitle>Yapılan İşlemler</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Add Service Form */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-7 space-y-2">
                    <Label htmlFor="serviceName">Hizmet / Parça Adı</Label>
                    <Input
                      id="serviceName"
                      placeholder="Örn: Yağ Değişimi"
                      value={currentService.name}
                      onChange={(e) => setCurrentService({...currentService, name: e.target.value})}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddService()}
                    />
                  </div>
                  <div className="md:col-span-3 space-y-2">
                    <Label htmlFor="servicePrice">Fiyat (TL)</Label>
                    <Input
                      id="servicePrice"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={currentService.price}
                      onChange={(e) => setCurrentService({...currentService, price: e.target.value})}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddService()}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label className="invisible">Ekle</Label>
                    <Button 
                      onClick={handleAddService} 
                      className="w-full gap-2"
                      variant="default"
                    >
                      <Plus className="w-4 h-4" />
                      Ekle
                    </Button>
                  </div>
                </div>

                {/* Services List */}
                {services.length > 0 && (
                  <>
                    <Separator />
                    <div className="space-y-2">
                      <div className="grid grid-cols-12 gap-2 text-sm font-semibold text-muted-foreground px-2">
                        <div className="col-span-8">Hizmet</div>
                        <div className="col-span-3 text-right">Fiyat</div>
                        <div className="col-span-1"></div>
                      </div>
                      {services.map((service) => (
                        <div 
                          key={service.id} 
                          className="grid grid-cols-12 gap-2 items-center p-3 bg-accent/50 rounded-lg hover:bg-accent transition-colors"
                        >
                          <div className="col-span-8 font-medium">{service.name}</div>
                          <div className="col-span-3 text-right font-semibold">
                            {service.price.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TL
                          </div>
                          <div className="col-span-1 flex justify-end">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveService(service.id)}
                              className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center p-4 bg-primary/5 rounded-lg border-2 border-primary/20">
                      <span className="text-lg font-bold">Genel Toplam:</span>
                      <span className="text-2xl font-bold text-primary">
                        {total.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TL
                      </span>
                    </div>
                  </>
                )}
                
                {services.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>Henüz hizmet eklenmedi</p>
                    <p className="text-sm">Yukarıdaki formu kullanarak hizmet ekleyebilirsiniz</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleSaveAndPrint}
                size="lg"
                className="flex-1 gap-2 text-base font-semibold"
                disabled={services.length === 0 || !customerName || !vehiclePlate}
              >
                <Printer className="w-5 h-5" />
                Fişi Kaydet ve Yazdır
              </Button>
              <Button
                onClick={handleReset}
                size="lg"
                variant="outline"
                className="sm:w-auto gap-2"
              >
                <X className="w-5 h-5" />
                Formu Temizle
              </Button>
            </div>
          </div>
        </div>

        {/* Invoice Preview - Show on print */}
        {showPreview && (
          <div className="print-only">
            <InvoicePreview invoice={invoiceData} />
          </div>
        )}
      </main>
    </div>
  );
}
