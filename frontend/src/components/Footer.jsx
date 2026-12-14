import React from 'react';
import { Leaf, ShieldCheck, Zap } from 'lucide-react';

export const Footer = () => (
  <footer className="app-footer flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
    <div className="flex items-center gap-2 text-sm">
      <Leaf size={15} />
      <strong>StockSmart</strong>
      <span className="footer-divider">/</span>
      <span>Retail inventory, thoughtfully managed.</span>
    </div>
    <div className="flex flex-wrap items-center gap-4 text-xs">
      <span className="footer-status"><ShieldCheck size={14} /> Role-based access</span>
      <span className="footer-status"><Zap size={14} /> Stock movement</span>
      <span>© {new Date().getFullYear()} StockSmart</span>
    </div>
  </footer>
);
