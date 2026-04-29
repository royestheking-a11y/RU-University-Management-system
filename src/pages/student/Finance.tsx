import { Routes, Route, Navigate } from 'react-router-dom';
import { Ledger } from './finance/Ledger';
import { MakePayment } from './finance/MakePayment';
import { MoneyReceipts } from './finance/MoneyReceipts';
import { Waivers } from './finance/Waivers';

export function Finance() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="ledger" replace />} />
      <Route path="ledger" element={<Ledger />} />
      <Route path="payment" element={<MakePayment />} />
      <Route path="receipts" element={<MoneyReceipts />} />
      <Route path="waivers" element={<Waivers />} />
    </Routes>
  );
}
