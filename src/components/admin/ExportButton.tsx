'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { exportOrdersToExcel } from '@/lib/actions';
import { Download } from 'lucide-react';

export default function ExportButton() {
  const [isLoading, setIsLoading] = useState(false);

  const handleExport = async () => {
    setIsLoading(true);
    const result = await exportOrdersToExcel();
    setIsLoading(false);

    if (result.success && result.buffer) {
      // This is the client-side logic to trigger the download
      const byteCharacters = atob(result.buffer);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `BlackTech_Orders_${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert(`Export failed: ${result.message}`);
    }
  };

  return (
    <Button onClick={handleExport} disabled={isLoading}>
      <Download className="mr-2 h-4 w-4" />
      {isLoading ? 'Exporting...' : 'Export to Excel'}
    </Button>
  );
}