import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, FileText, Printer, Trash2, Calendar, Car, Phone } from 'lucide-react';
import { toast } from 'sonner';
import InvoicePreview from '@/components/InvoicePreview';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function HistoryPage() {
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  // Load invoices from localStorage
  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = () => {
    try {
      const stored = localStorage.getItem('invoices');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Sort by date, newest first
        const sorted = parsed.sort((a, b) => new Date(b.date) - new Date(a.date));
        setInvoices(sorted);
      }
    } catch (error) {
      toast.error('Fişler yüklenirken hata oluştu');
    }
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // View and print invoice
  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setShowPreview(true);
    setTimeout(() => {
      window.print();
    }, 300);
  };

  // Delete invoice
  const handleDeleteInvoice = (invoiceId) => {
    try {
      const filtered = invoices.filter(inv => inv.id !== invoiceId);
      localStorage.setItem('invoices', JSON.stringify(filtered));
      setInvoices(filtered);
      toast.success('Fiş silindi');
    } catch (error) {
      toast.error('Silme işlemi başarısız');
    }
  };

  // Delete all invoices
  const handleDeleteAll = () => {
    try {
      localStorage.removeItem('invoices');
      setInvoices([]);
      toast.success('Tüm fişler silindi');
    } catch (error) {
      toast.error('Silme işlemi başarısız');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header - Hide on print */}
      <header className="no-print border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/')}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-foreground">Geçmiş Fişler</h1>
                <p className="text-sm text-muted-foreground">
                  {invoices.length} adet kayıt bulundu
                </p>
              </div>
            </div>
            {invoices.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" size="sm" className="gap-2">
                    <Trash2 className="w-4 h-4" />
                    Tümünü Sil
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Tüm fişler silinecek</AlertDialogTitle>
                    <AlertDialogDescription>
                      Bu işlem geri alınamaz. Tüm kayıtlı fişler kalıcı olarak silinecektir.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>İptal</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDeleteAll} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                      Evet, Sil
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Invoice List - Hide when printing */}
        <div className={showPreview ? 'no-print' : ''}>
          {invoices.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <FileText className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">Henüz fiş bulunmuyor</h3>
                <p className="text-muted-foreground mb-6">İlk servis fişinizi oluşturmak için ana sayfaya gidin</p>
                <Button onClick={() => navigate('/')} className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Ana Sayfaya Dön
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {invoices.map((invoice) => (
                <Card key={invoice.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                      {/* Invoice Info */}
                      <div className="lg:col-span-8 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="secondary" className="font-mono text-xs">
                                {invoice.id}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                <Calendar className="w-3 h-3 mr-1" />
                                {formatDate(invoice.date)}
                              </Badge>
                            </div>
                            <h3 className="text-lg font-bold flex items-center gap-2">
                              {invoice.customer.name}
                            </h3>
                            {invoice.customer.phone && (
                              <p className="text-sm text-muted-foreground flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                {invoice.customer.phone}
                              </p>
                            )}
                          </div>
                        </div>
                        
                        <Separator />
                        
                        <div className="flex items-center gap-2 text-sm">
                          <Car className="w-4 h-4 text-primary" />
                          <span className="font-semibold">{invoice.vehicle.plate}</span>
                          {invoice.vehicle.brand && (
                            <span className="text-muted-foreground">
                              • {invoice.vehicle.brand} {invoice.vehicle.model}
                            </span>
                          )}
                          {invoice.vehicle.year && (
                            <span className="text-muted-foreground">({invoice.vehicle.year})</span>
                          )}
                        </div>
                        
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-muted-foreground">Yapılan İşlemler:</p>
                          <div className="flex flex-wrap gap-2">
                            {invoice.services.slice(0, 3).map((service, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {service.name}
                              </Badge>
                            ))}
                            {invoice.services.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{invoice.services.length - 3} daha
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      {/* Total and Actions */}
                      <div className="lg:col-span-4 flex flex-col justify-between items-end space-y-3">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground mb-1">Toplam Tutar</p>
                          <p className="text-2xl font-bold text-primary">
                            {invoice.total.toLocaleString('tr-TR', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2
                            })} TL
                          </p>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleViewInvoice(invoice)}
                            className="gap-2"
                          >
                            <Printer className="w-4 h-4" />
                            Yazdır
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Fişi sil?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Bu fiş kalıcı olarak silinecektir. Bu işlem geri alınamaz.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>İptal</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => handleDeleteInvoice(invoice.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Sil
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Invoice Preview for Print */}
        {showPreview && selectedInvoice && (
          <div className="print-only">
            <InvoicePreview invoice={selectedInvoice} />
          </div>
        )}
      </main>
    </div>
  );
}
