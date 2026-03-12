import { DCData, DetailItem, FilteredData } from '../types/delivery';

class DataService {
  private cache: Map<string, DCData> = new Map();
  private allData: DCData[] | null = null;

  async loadAllData(): Promise<DCData[]> {
    if (this.allData) {
      return this.allData;
    }

    const loadPromises: Promise<DCData>[] = [];

    for (let i = 1; i <= 100; i++) {
      loadPromises.push(this.loadDCFile(i));
    }

    this.allData = await Promise.all(loadPromises);
    return this.allData;
  }

  private async loadDCFile(dcNumber: number): Promise<DCData> {
    const cacheKey = `dc${dcNumber}`;

    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    try {
      const response = await fetch(`/data/dc${dcNumber}.json`);
      if (!response.ok) {
        throw new Error(`Failed to load dc${dcNumber}.json`);
      }
      const data: DCData = await response.json();
      this.cache.set(cacheKey, data);
      return data;
    } catch (error) {
      console.error(`Error loading dc${dcNumber}.json:`, error);
      return { pallet: [], meta: { log_sscc_r_request_id: '' } };
    }
  }

  async getUniqueStores(): Promise<string[]> {
    const data = await this.loadAllData();
    const storesSet = new Set<string>();

    data.forEach(dcData => {
      dcData.pallet.forEach(pallet => {
        storesSet.add(pallet.header.store_name);
      });
    });

    return Array.from(storesSet).sort();
  }

  async getDistributionCentersForStore(storeName: string): Promise<string[]> {
    const data = await this.loadAllData();
    const dcsSet = new Set<string>();

    data.forEach(dcData => {
      dcData.pallet.forEach(pallet => {
        if (pallet.header.store_name === storeName) {
          dcsSet.add(pallet.header.distribution_center);
        }
      });
    });

    return Array.from(dcsSet).sort();
  }

  async getFilteredData(
    storeName: string,
    distributionCenter: string
  ): Promise<FilteredData | null> {
    const data = await this.loadAllData();
    let matchingPallet = null;

    for (const dcData of data) {
      const pallet = dcData.pallet.find(
        p =>
          p.header.store_name === storeName &&
          p.header.distribution_center === distributionCenter
      );

      if (pallet) {
        matchingPallet = pallet;
        break;
      }
    }

    if (!matchingPallet) {
      return null;
    }

    const details = matchingPallet.detail;
    const totalSKUs = details.length;
    const totalWeight = details.reduce(
      (sum, item) => sum + parseFloat(item.weight),
      0
    );
    const totalOrders = details.reduce(
      (sum, item) => sum + parseFloat(item.quantity_ordered),
      0
    );

    return {
      header: matchingPallet.header,
      details,
      totalSKUs,
      totalWeight: Math.round(totalWeight * 100) / 100,
      totalOrders: Math.round(totalOrders * 100) / 100,
    };
  }

  clearCache(): void {
    this.cache.clear();
    this.allData = null;
  }
}

export const dataService = new DataService();
