import { DetailItem } from '../types/delivery';

export function exportToExcel(details: DetailItem[], storeName: string, dcName: string) {
  const headers = [
    'Reference Number',
    'UPC',
    'SKU Description',
    'Package Type',
    'Brand',
    'Quantity Ordered',
    'Quantity Picked',
    'Packages Per Case',
    'Weight (lbs)',
    'SKU Location',
    'Pick Time',
    'Length (in)',
    'Width (in)',
    'Height (in)',
  ];

  const rows = details.map(item => [
    item.reference_number,
    item.upc,
    item.sku_description,
    item.package_type,
    item.brand,
    item.quantity_ordered,
    item.quantity_picked,
    item.qty_of_packages_per_case,
    item.weight,
    item.sku_location,
    item.pick_time,
    item.package_length,
    item.package_width,
    item.package_height,
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row =>
      row.map(cell => {
        const cellStr = String(cell);
        if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
          return `"${cellStr.replace(/"/g, '""')}"`;
        }
        return cellStr;
      }).join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  const fileName = `${storeName.replace(/[^a-z0-9]/gi, '_')}_${dcName.replace(/[^a-z0-9]/gi, '_')}_${new Date().toISOString().split('T')[0]}.csv`;

  link.setAttribute('href', url);
  link.setAttribute('download', fileName);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
