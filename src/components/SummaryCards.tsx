import { Package, Weight, ShoppingCart } from 'lucide-react';

interface SummaryCardsProps {
  totalSKUs: number;
  totalWeight: number;
  totalOrders: number;
}

export function SummaryCards({ totalSKUs, totalWeight, totalOrders }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-sm border border-blue-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-blue-700 mb-1">Total SKUs</p>
            <p className="text-3xl font-bold text-blue-900">{totalSKUs}</p>
          </div>
          <div className="bg-blue-500 rounded-full p-3">
            <Package className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-sm border border-green-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-green-700 mb-1">Total Weight (lbs)</p>
            <p className="text-3xl font-bold text-green-900">{totalWeight.toFixed(2)}</p>
          </div>
          <div className="bg-green-500 rounded-full p-3">
            <Weight className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-sm border border-orange-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-orange-700 mb-1">Total Units Ordered</p>
            <p className="text-3xl font-bold text-orange-900">{totalOrders.toFixed(2)}</p>
          </div>
          <div className="bg-orange-500 rounded-full p-3">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}
