export interface DetailItem {
  reference_number: string;
  upc: string;
  sku_description: string;
  package_type: string;
  brand: string;
  quantity_ordered: string;
  quantity_picked: string;
  qty_of_packages_per_case: number;
  weight: string;
  sku_location: string;
  pick_time: string;
  package_length: string;
  package_width: string;
  package_height: string;
}

export interface PalletHeader {
  distribution_center: string;
  order_number: string;
  sscc: string;
  pallet_number: string;
  stop_number: string;
  delivery_date: string;
  order_date: string;
  store_name: string;
  store_number: string;
  store_address: string;
  latitude: string;
  longitude: string;
  status: string;
  local_route: string;
  national_route: string;
  operator_id: string;
  operator_name: string;
  pallet_type: string;
  delivery_driver_id: string;
  delivery_driver_name: string;
}

export interface Pallet {
  header: PalletHeader;
  detail: DetailItem[];
}

export interface DCData {
  pallet: Pallet[];
  meta: {
    log_sscc_r_request_id: string;
  };
}

export interface FilteredData {
  header: PalletHeader;
  details: DetailItem[];
  totalSKUs: number;
  totalWeight: number;
  totalOrders: number;
}
