import { MapPin, Building2, Calendar, User, Truck } from 'lucide-react';
import { PalletHeader } from '../types/delivery';

interface LocationSectionProps {
  header: PalletHeader;
}

export function LocationSection({ header }: LocationSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <MapPin className="w-6 h-6 text-blue-600" />
        Delivery Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500">Store Name</p>
          <p className="text-lg font-semibold text-gray-900">{header.store_name}</p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500">Store Number</p>
          <p className="text-lg font-semibold text-gray-900">{header.store_number}</p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500 flex items-center gap-1">
            <Building2 className="w-4 h-4" />
            Distribution Center
          </p>
          <p className="text-lg font-semibold text-gray-900">{header.distribution_center}</p>
        </div>

        <div className="space-y-1 md:col-span-2">
          <p className="text-sm font-medium text-gray-500">Store Address</p>
          <p className="text-lg font-semibold text-gray-900">{header.store_address}</p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500">Status</p>
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
            header.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
            header.status === 'IN TRANSIT' ? 'bg-blue-100 text-blue-800' :
            header.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {header.status}
          </span>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500 flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            Delivery Date
          </p>
          <p className="text-lg font-semibold text-gray-900">{header.delivery_date}</p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500">Order Number</p>
          <p className="text-lg font-semibold text-gray-900">{header.order_number}</p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500 flex items-center gap-1">
            <User className="w-4 h-4" />
            Operator
          </p>
          <p className="text-lg font-semibold text-gray-900">{header.operator_name}</p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500 flex items-center gap-1">
            <Truck className="w-4 h-4" />
            Driver
          </p>
          <p className="text-lg font-semibold text-gray-900">{header.delivery_driver_name}</p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500">Pallet Type</p>
          <p className="text-lg font-semibold text-gray-900">{header.pallet_type.replace(/_/g, ' ')}</p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500">Local Route</p>
          <p className="text-lg font-semibold text-gray-900">{header.local_route || 'N/A'}</p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500">Coordinates</p>
          <p className="text-sm font-mono text-gray-700">{header.latitude}, {header.longitude}</p>
        </div>
      </div>
    </div>
  );
}
