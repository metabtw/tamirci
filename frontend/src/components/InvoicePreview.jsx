import { Separator } from '@/components/ui/separator';

export const InvoicePreview = ({ invoice }) => {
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

  return (
    <div className="invoice-print bg-white text-black p-8" style={{ maxWidth: '210mm', margin: '0 auto' }}>
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#1e40af' }}>OTO SERVİS FİŞİ</h1>
            <p className="text-sm" style={{ color: '#6b7280' }}>Araç Bakım ve Onarım</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold" style={{ color: '#6b7280' }}>Fiş No:</p>
            <p className="font-mono font-bold">{invoice.id}</p>
            <p className="text-sm mt-2" style={{ color: '#6b7280' }}>{formatDate(invoice.date)}</p>
          </div>
        </div>
        
        <div style={{ borderBottom: '2px solid #e5e7eb' }} className="mb-6"></div>
      </div>

      {/* Customer & Vehicle Info */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="text-sm font-bold mb-3" style={{ color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Müşteri Bilgileri
          </h2>
          <div className="space-y-2">
            <div>
              <p className="text-xs" style={{ color: '#9ca3af' }}>Ad Soyad</p>
              <p className="font-semibold text-base">{invoice.customer.name}</p>
            </div>
            {invoice.customer.phone && (
              <div>
                <p className="text-xs" style={{ color: '#9ca3af' }}>Telefon</p>
                <p className="font-semibold">{invoice.customer.phone}</p>
              </div>
            )}
          </div>
        </div>
        
        <div>
          <h2 className="text-sm font-bold mb-3" style={{ color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Araç Bilgileri
          </h2>
          <div className="space-y-2">
            <div>
              <p className="text-xs" style={{ color: '#9ca3af' }}>Plaka</p>
              <p className="font-bold text-lg" style={{ color: '#1e40af' }}>{invoice.vehicle.plate}</p>
            </div>
            {(invoice.vehicle.brand || invoice.vehicle.model) && (
              <div>
                <p className="text-xs" style={{ color: '#9ca3af' }}>Araç</p>
                <p className="font-semibold">
                  {invoice.vehicle.brand} {invoice.vehicle.model}
                  {invoice.vehicle.year && ` (${invoice.vehicle.year})`}
                </p>
              </div>
            )}
            {invoice.vehicle.km && (
              <div>
                <p className="text-xs" style={{ color: '#9ca3af' }}>Kilometre</p>
                <p className="font-semibold">{invoice.vehicle.km} KM</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Services Table */}
      <div className="mb-8">
        <h2 className="text-sm font-bold mb-4" style={{ color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Yapılan İşlemler
        </h2>
        <table className="w-full" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #d1d5db' }}>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: '#374151' }}>Sıra</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: '#374151' }}>Hizmet / Parça</th>
              <th className="text-right py-3 px-4 text-sm font-semibold" style={{ color: '#374151' }}>Fiyat</th>
            </tr>
          </thead>
          <tbody>
            {invoice.services.map((service, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td className="py-3 px-4 text-sm" style={{ color: '#6b7280' }}>{index + 1}</td>
                <td className="py-3 px-4 font-medium">{service.name}</td>
                <td className="py-3 px-4 text-right font-semibold">
                  {service.price.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TL
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Total */}
      <div className="flex justify-end mb-8">
        <div className="w-64">
          <div className="flex justify-between items-center py-4 px-6" style={{ backgroundColor: '#eff6ff', border: '2px solid #1e40af', borderRadius: '8px' }}>
            <span className="font-bold text-lg">TOPLAM:</span>
            <span className="font-bold text-2xl" style={{ color: '#1e40af' }}>
              {invoice.total.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TL
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 pt-6" style={{ borderTop: '1px solid #e5e7eb' }}>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-xs mb-8" style={{ color: '#9ca3af' }}>Müşteri İmzası</p>
            <div style={{ borderBottom: '1px solid #d1d5db', height: '1px' }}></div>
          </div>
          <div>
            <p className="text-xs mb-8" style={{ color: '#9ca3af' }}>Yetkili İmzası</p>
            <div style={{ borderBottom: '1px solid #d1d5db', height: '1px' }}></div>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <p className="text-xs" style={{ color: '#9ca3af' }}>
            Bu belge elektronik ortamda oluşturulmuş olup, imza yerine geçmez.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;
