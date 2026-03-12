import { ChevronDown } from 'lucide-react';

interface FilterSectionProps {
  stores: string[];
  selectedStore: string;
  distributionCenters: string[];
  selectedDC: string;
  onStoreChange: (store: string) => void;
  onDCChange: (dc: string) => void;
  isLoadingDCs: boolean;
}

export function FilterSection({
  stores,
  selectedStore,
  distributionCenters,
  selectedDC,
  onStoreChange,
  onDCChange,
  isLoadingDCs,
}: FilterSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Filter Controls</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="store-select" className="block text-sm font-medium text-gray-700">
            Customer / Store
          </label>
          <div className="relative">
            <select
              id="store-select"
              value={selectedStore}
              onChange={(e) => onStoreChange(e.target.value)}
              className="w-full appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-10 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer hover:border-gray-400"
            >
              <option value="">Select a customer...</option>
              {stores.map((store) => (
                <option key={store} value={store}>
                  {store}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="dc-select" className="block text-sm font-medium text-gray-700">
            Distribution Center
          </label>
          <div className="relative">
            <select
              id="dc-select"
              value={selectedDC}
              onChange={(e) => onDCChange(e.target.value)}
              disabled={!selectedStore || isLoadingDCs}
              className="w-full appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-10 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer hover:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              <option value="">
                {isLoadingDCs ? 'Loading...' : selectedStore ? 'Select a distribution center...' : 'Select customer first'}
              </option>
              {distributionCenters.map((dc) => (
                <option key={dc} value={dc}>
                  {dc}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
