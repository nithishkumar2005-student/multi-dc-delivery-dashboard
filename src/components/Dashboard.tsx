import { useState, useEffect } from 'react';
import { Download, Loader2, Package } from 'lucide-react';
import { dataService } from '../services/dataService';
import { FilteredData } from '../types/delivery';
import { FilterSection } from './FilterSection';
import { SummaryCards } from './SummaryCards';
import { LocationSection } from './LocationSection';
import { ProductTable } from './ProductTable';
import { exportToExcel } from '../utils/exportExcel';

export function Dashboard() {
  const [stores, setStores] = useState<string[]>([]);
  const [selectedStore, setSelectedStore] = useState<string>('');
  const [distributionCenters, setDistributionCenters] = useState<string[]>([]);
  const [selectedDC, setSelectedDC] = useState<string>('');
  const [filteredData, setFilteredData] = useState<FilteredData | null>(null);
  const [isLoadingStores, setIsLoadingStores] = useState(true);
  const [isLoadingDCs, setIsLoadingDCs] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);

  useEffect(() => {
    loadStores();
  }, []);

  useEffect(() => {
    if (selectedStore) {
      loadDistributionCenters(selectedStore);
    } else {
      setDistributionCenters([]);
      setSelectedDC('');
      setFilteredData(null);
    }
  }, [selectedStore]);

  useEffect(() => {
    if (selectedStore && selectedDC) {
      loadFilteredData(selectedStore, selectedDC);
    } else {
      setFilteredData(null);
    }
  }, [selectedStore, selectedDC]);

  const loadStores = async () => {
    try {
      setIsLoadingStores(true);
      const storeList = await dataService.getUniqueStores();
      setStores(storeList);
    } catch (error) {
      console.error('Error loading stores:', error);
    } finally {
      setIsLoadingStores(false);
    }
  };

  const loadDistributionCenters = async (storeName: string) => {
    try {
      setIsLoadingDCs(true);
      setSelectedDC('');
      const dcList = await dataService.getDistributionCentersForStore(storeName);
      setDistributionCenters(dcList);
    } catch (error) {
      console.error('Error loading distribution centers:', error);
    } finally {
      setIsLoadingDCs(false);
    }
  };

  const loadFilteredData = async (storeName: string, dc: string) => {
    try {
      setIsLoadingData(true);
      const data = await dataService.getFilteredData(storeName, dc);
      setFilteredData(data);
    } catch (error) {
      console.error('Error loading filtered data:', error);
    } finally {
      setIsLoadingData(false);
    }
  };

  const handleExport = () => {
    if (filteredData) {
      exportToExcel(filteredData.details, selectedStore, selectedDC);
    }
  };

  if (isLoadingStores) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-lg text-gray-600">Loading distribution center data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="w-full max-w-[1920px] mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Package className="w-10 h-10 text-blue-600" />
              <div>
                <h1 className="text-4xl font-bold text-gray-900">
                  Multi-Distribution Center Dashboard
                </h1>
                <p className="text-gray-600 mt-1">
                  Enterprise Delivery Operations Platform
                </p>
              </div>
            </div>
            {filteredData && (
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg font-medium"
              >
                <Download className="w-5 h-5" />
                Export to Excel
              </button>
            )}
          </div>
        </div>

        <FilterSection
          stores={stores}
          selectedStore={selectedStore}
          distributionCenters={distributionCenters}
          selectedDC={selectedDC}
          onStoreChange={setSelectedStore}
          onDCChange={setSelectedDC}
          isLoadingDCs={isLoadingDCs}
        />

        {isLoadingData && (
          <div className="mt-8 text-center py-12">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
            <p className="text-lg text-gray-600">Loading operational data...</p>
          </div>
        )}

        {!isLoadingData && !filteredData && selectedStore && selectedDC && (
          <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">
              No data found for this customer and distribution center combination.
            </p>
          </div>
        )}

        {!isLoadingData && !filteredData && (!selectedStore || !selectedDC) && (
          <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">
              Select customer & distribution center to view operational data.
            </p>
          </div>
        )}

        {!isLoadingData && filteredData && (
          <div className="mt-8 space-y-8">
            <SummaryCards
              totalSKUs={filteredData.totalSKUs}
              totalWeight={filteredData.totalWeight}
              totalOrders={filteredData.totalOrders}
            />

            <LocationSection header={filteredData.header} />

            <ProductTable details={filteredData.details} />
          </div>
        )}
      </div>
    </div>
  );
}
