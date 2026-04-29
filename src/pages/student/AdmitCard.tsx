import { useState } from 'react';
import { IdCard, Settings, Download, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { toast } from 'sonner';

// Mock Data Structure
interface ExamPayment {
  id: number;
  examination: string;
  requiredPayment: number; // Percentage
  completedPayment: number; // Percentage
  payableAmount: number; // Currency
}

const initialData: ExamPayment[] = [
  {
    id: 1,
    examination: 'Mid Term Examination',
    requiredPayment: 70,
    completedPayment: 69.36,
    payableAmount: 175.00,
  },
  {
    id: 2,
    examination: 'Final Examination',
    requiredPayment: 100,
    completedPayment: 69.36,
    payableAmount: 8320.00,
  }
];

export function AdmitCard() {
  const [payments, setPayments] = useState<ExamPayment[]>(initialData);
  const [processingId, setProcessingId] = useState<number | null>(null);

  const handlePay = (id: number) => {
    setProcessingId(id);
    
    // Simulate API call
    setTimeout(() => {
      setPayments(prev => prev.map(item => {
        if (item.id === id) {
          return {
            ...item,
            completedPayment: item.requiredPayment,
            payableAmount: 0
          };
        }
        return item;
      }));
      setProcessingId(null);
      toast.success("Payment successful!");
    }, 1500);
  };

  const handleDownload = (examName: string) => {
    toast.success(`Downloading admit card for ${examName}...`);
    // Here you would implement the actual PDF download logic
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] p-6 relative">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-0.5 rounded border border-gray-700">
             <IdCard className="h-5 w-5 text-gray-800" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">Admit Card</h1>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        {/* Card Header */}
        <div className="bg-[#800000]/5 py-4 px-6 text-center border-b border-[#800000]/10">
          <h2 className="text-[#800000] font-bold text-lg">Download Admit Card</h2>
        </div>

        {/* Table Container */}
        <div className="p-6">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-gray-100">
                <TableHead className="font-bold text-gray-800 w-[30%]">Examination</TableHead>
                <TableHead className="text-center font-bold text-gray-800">Required Payment</TableHead>
                <TableHead className="text-center font-bold text-gray-800">Completed Payment</TableHead>
                <TableHead className="text-left font-bold text-gray-800 pl-8">Payable Amount</TableHead>
                <TableHead className="text-right font-bold text-gray-800"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((row) => {
                const isPaid = row.completedPayment >= row.requiredPayment;
                
                return (
                  <TableRow key={row.id} className="hover:bg-gray-50/50 border-b border-gray-50 last:border-0 h-20">
                    <TableCell className="font-bold text-gray-700 text-base">
                      {row.examination}
                    </TableCell>
                    <TableCell className="text-center text-gray-600 font-medium">
                      {row.requiredPayment}%
                    </TableCell>
                    <TableCell className="text-center font-medium">
                      <span className={isPaid ? "text-green-600" : "text-red-500"}>
                        {row.completedPayment.toFixed(2)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-left text-gray-800 font-bold pl-8">
                      {isPaid ? "Paid" : `৳ ${row.payableAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                    </TableCell>
                    <TableCell className="text-right pr-4">
                      {isPaid ? (
                        <Button 
                          onClick={() => handleDownload(row.examination)}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white min-w-[100px]"
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </Button>
                      ) : (
                        <Button 
                          onClick={() => handlePay(row.id)}
                          disabled={processingId === row.id}
                          className="bg-[#800000] hover:bg-[#600000] text-white min-w-[100px] rounded-full px-8"
                        >
                          {processingId === row.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            "Pay"
                          )}
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Floating Settings Button */}
    </div>
  );
}
