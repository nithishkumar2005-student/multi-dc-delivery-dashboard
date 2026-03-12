import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distributionCenters = [
  'Birmingham DC', 'Atlanta DC', 'Houston DC', 'Dallas DC', 'Phoenix DC',
  'Los Angeles DC', 'San Francisco DC', 'Seattle DC', 'Portland DC', 'Denver DC',
  'Chicago DC', 'Detroit DC', 'Minneapolis DC', 'Milwaukee DC', 'St. Louis DC',
  'Kansas City DC', 'Memphis DC', 'Nashville DC', 'Charlotte DC', 'Raleigh DC',
  'Miami DC', 'Tampa DC', 'Orlando DC', 'Jacksonville DC', 'New Orleans DC',
  'Boston DC', 'New York DC', 'Philadelphia DC', 'Baltimore DC', 'Washington DC',
  'Pittsburgh DC', 'Cleveland DC', 'Cincinnati DC', 'Indianapolis DC', 'Columbus DC',
  'Las Vegas DC', 'Salt Lake City DC', 'Albuquerque DC', 'Tucson DC', 'San Diego DC',
  'Sacramento DC', 'Fresno DC', 'Oakland DC', 'San Jose DC', 'Riverside DC',
  'Anaheim DC', 'Bakersfield DC', 'Stockton DC', 'Austin DC', 'San Antonio DC',
  'Fort Worth DC', 'El Paso DC', 'Corpus Christi DC', 'Plano DC', 'Laredo DC',
  'Lubbock DC', 'Garland DC', 'Irving DC', 'Amarillo DC', 'Grand Prairie DC',
  'Brownsville DC', 'McKinney DC', 'Frisco DC', 'Pasadena DC', 'Mesquite DC',
  'Killeen DC', 'McAllen DC', 'Waco DC', 'Carrollton DC', 'Beaumont DC',
  'Abilene DC', 'Round Rock DC', 'Richardson DC', 'Midland DC', 'Odessa DC',
  'Wichita Falls DC', 'Denton DC', 'Tyler DC', 'College Station DC', 'Pearland DC',
  'League City DC', 'Longview DC', 'Bryan DC', 'Baytown DC', 'Pharr DC',
  'Temple DC', 'Missouri City DC', 'Flower Mound DC', 'Harlingen DC', 'North Richland Hills DC',
  'Victoria DC', 'Conroe DC', 'New Braunfels DC', 'Mansfield DC', 'Cedar Park DC',
  'Rowlett DC', 'Port Arthur DC', 'Euless DC', 'Georgetown DC', 'Pflugerville DC'
];

const storeNames = [
  'Amrit October 25', 'Sunshine Liquor', 'Valley View Beverages', 'Metro Wine & Spirits',
  'Riverside Package Store', 'Summit Beer & Wine', 'Downtown Liquor Mart', 'Eastside Beverages',
  'Westend Wine Shop', 'Northgate Spirits', 'Southpoint Liquor', 'Central Market Wines',
  'Parkway Package Store', 'Highland Beverages', 'Lakeside Wine & Spirits', 'Plaza Liquor Store',
  'Gateway Beer Depot', 'Crossroads Wine Shop', 'Harbor Spirits', 'Mountain View Liquor',
  'Coastal Beverages', 'Prairie Wine & Beer', 'Urban Spirits', 'Suburban Package Store',
  'Express Liquor Mart', 'Premium Wine Gallery', 'Elite Beverages', 'Royal Spirits',
  'Crown Liquor Store', 'Diamond Wine Shop', 'Golden Gate Beverages', 'Silver Star Liquor',
  'Bronze Package Store', 'Platinum Spirits', 'Emerald Wine & Beer', 'Ruby Liquor Mart',
  'Sapphire Beverages', 'Pearl Wine Shop', 'Opal Package Store', 'Amber Spirits',
  'Jade Liquor Store', 'Crystal Beverages', 'Topaz Wine & Beer', 'Granite Package Store',
  'Marble Spirits', 'Quartz Liquor Mart', 'Slate Beverages', 'Limestone Wine Shop',
  'Sandstone Package Store', 'Cobblestone Spirits'
];

const streets = [
  'Research Park Drive', 'Main Street', 'Oak Avenue', 'Maple Boulevard', 'Pine Street',
  'Elm Drive', 'Cedar Lane', 'Birch Road', 'Willow Way', 'Spruce Court',
  'Ash Avenue', 'Cherry Street', 'Walnut Boulevard', 'Hickory Drive', 'Poplar Lane',
  'Magnolia Road', 'Dogwood Way', 'Sycamore Court', 'Cypress Avenue', 'Redwood Street',
  'Sequoia Boulevard', 'Juniper Drive', 'Aspen Lane', 'Cottonwood Road', 'Mesquite Way',
  'Pecan Court', 'Chestnut Avenue', 'Beech Street', 'Hemlock Boulevard', 'Fir Drive'
];

const cities = [
  'The Woodlands, TX', 'Houston, TX', 'Dallas, TX', 'Austin, TX', 'San Antonio, TX',
  'Phoenix, AZ', 'Los Angeles, CA', 'San Francisco, CA', 'Seattle, WA', 'Portland, OR',
  'Denver, CO', 'Chicago, IL', 'Detroit, MI', 'Minneapolis, MN', 'Milwaukee, WI',
  'Atlanta, GA', 'Miami, FL', 'Boston, MA', 'New York, NY', 'Philadelphia, PA'
];

const brands = [
  'MODELO_ESPECIAL', 'CORONA_EXTRA', 'BUD_LIGHT', 'BUDWEISER', 'COORS_LIGHT',
  'MILLER_LITE', 'HEINEKEN', 'STELLA_ARTOIS', 'GUINNESS', 'BLUE_MOON',
  'SAM_ADAMS', 'SIERRA_NEVADA', 'NEW_BELGIUM', 'LAGUNITAS', 'STONE_IPA',
  'DOS_EQUIS', 'TECATE', 'PACIFICO', 'NEGRA_MODELO', 'VICTORIA'
];

const packageTypes = [
  '24/12 OZ GLASS BOTTLE', '2_12_12_OZ_GLASS_BOTTLE', '24_12_OZ_CAN',
  '18/12 OZ GLASS BOTTLE', '12/12 OZ GLASS BOTTLE', '6/12 OZ GLASS BOTTLE',
  '30/12 OZ CAN', '12/16 OZ CAN', '6/16 OZ CAN', '4/16 OZ CAN'
];

const skuDescriptions = [
  'Modelo Especial 24/12 Bottle', 'Corona Extra 24/12 Bottle', 'Bud Light 24/12 Can',
  'Budweiser 24/12 Can', 'Corona Extra 2/12/12 Bottle', 'Bud Light 24/12 Pre-Print Bottle',
  'Modelo Especial 2/12/12 Bottle', 'Modelo Especial 24/12 Can', 'Coors Light 24/12 Can',
  'Miller Lite 24/12 Bottle', 'Heineken 24/12 Bottle', 'Stella Artois 24/11.2 Bottle',
  'Guinness Draught 24/11.2 Can', 'Blue Moon Belgian White 24/12 Bottle', 'Sam Adams Boston Lager 24/12 Bottle',
  'Sierra Nevada Pale Ale 24/12 Bottle', 'New Belgium Fat Tire 24/12 Bottle', 'Lagunitas IPA 24/12 Can',
  'Stone IPA 24/12 Bottle', 'Dos Equis Lager 24/12 Bottle', 'Tecate Light 24/12 Can',
  'Pacifico Clara 24/12 Bottle', 'Negra Modelo 24/12 Bottle', 'Victoria 24/12 Bottle'
];

const routes = [
  'Feb03G3', 'Feb04G1', 'Feb05G2', 'Feb06G4', 'Feb07G5',
  'Feb08G1', 'Feb09G2', 'Feb10G3', 'Feb11G4', 'Feb12G5'
];

const operators = [
  { id: '1', name: 'Gayathri' },
  { id: '2', name: 'John Smith' },
  { id: '3', name: 'Maria Garcia' },
  { id: '4', name: 'David Chen' },
  { id: '5', name: 'Sarah Johnson' },
  { id: '6', name: 'Michael Brown' },
  { id: '7', name: 'Emily Davis' },
  { id: '8', name: 'Robert Wilson' },
  { id: '9', name: 'Jennifer Martinez' },
  { id: '10', name: 'James Anderson' }
];

const drivers = [
  { id: '1', name: 'Gayathri D.' },
  { id: '2', name: 'Tom Peterson' },
  { id: '3', name: 'Lisa Thompson' },
  { id: '4', name: 'Carlos Rodriguez' },
  { id: '5', name: 'Amanda White' },
  { id: '6', name: 'Kevin Lee' },
  { id: '7', name: 'Rachel Green' },
  { id: '8', name: 'Daniel Kim' },
  { id: '9', name: 'Michelle Taylor' },
  { id: '10', name: 'Christopher Moore' }
];

const statuses = ['QA TESTING', 'IN TRANSIT', 'DELIVERED', 'PENDING', 'READY FOR PICKUP'];

const locations = [
  'RTCLAB', 'RTCLAB1', 'P-102-A', 'P-102-B', 'P-103-A', 'P-103-B',
  'A-101-A', 'A-101-B', 'A-102-A', 'A-102-B', 'B-201-A', 'B-201-B',
  'B-202-A', 'B-202-B', 'C-301-A', 'C-301-B', 'C-302-A', 'C-302-B'
];

let usedReferenceNumbers = new Set();
let usedUPCs = new Set();
let currentRefNumber = 1000000;
let currentUPC = 80000000000;

function generateUniqueReferenceNumber() {
  let refNum;
  do {
    refNum = String(currentRefNumber++);
  } while (usedReferenceNumbers.has(refNum));
  usedReferenceNumbers.add(refNum);
  return refNum;
}

function generateUniqueUPC() {
  let upc;
  do {
    upc = String(currentUPC++).padStart(12, '0');
  } while (usedUPCs.has(upc));
  usedUPCs.add(upc);
  return upc;
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max, decimals = 2) {
  return (Math.random() * (max - min) + min).toFixed(decimals);
}

function generateDate(daysOffset = 0) {
  const date = new Date('2026-02-04');
  date.setDate(date.getDate() + daysOffset);
  return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
}

function generateDateTime(daysOffset = 0) {
  const date = new Date('2026-02-04');
  date.setDate(date.getDate() + daysOffset);
  const hours = randomInt(8, 17);
  const minutes = randomInt(0, 59);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours > 12 ? hours - 12 : hours;
  return `${date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })} ${displayHours}.${String(minutes).padStart(2, '0')} ${period}`;
}

function generateLatLng() {
  return {
    latitude: randomFloat(25.0, 48.0, 7),
    longitude: randomFloat(-125.0, -65.0, 7)
  };
}

function generateDetailItem() {
  const brand = randomElement(brands);
  const packageType = randomElement(packageTypes);
  const skuDesc = randomElement(skuDescriptions);
  const quantityOrdered = randomInt(1, 10);
  const quantityPicked = Math.random() > 0.1 ? quantityOrdered : randomInt(1, quantityOrdered);

  return {
    reference_number: generateUniqueReferenceNumber(),
    upc: generateUniqueUPC(),
    sku_description: skuDesc,
    package_type: packageType,
    brand: brand,
    quantity_ordered: quantityOrdered.toFixed(2),
    quantity_picked: quantityPicked.toFixed(2),
    qty_of_packages_per_case: randomInt(1, 4),
    weight: randomFloat(15.0, 35.0),
    sku_location: randomElement(locations),
    pick_time: generateDateTime(),
    package_length: randomFloat(10.0, 20.0),
    package_width: randomFloat(8.0, 15.0),
    package_height: randomFloat(5.0, 12.0)
  };
}

function generatePallet(dcIndex, palletIndex) {
  const orderNumber = String(20000000 + dcIndex * 1000 + palletIndex).slice(0, 8);
  const storeNumber = String(100000 + randomInt(1000, 999999));
  const storeName = randomElement(storeNames);
  const streetNumber = randomInt(1000, 99999);
  const street = randomElement(streets);
  const city = randomElement(cities);
  const latLng = generateLatLng();
  const operator = randomElement(operators);
  const driver = randomElement(drivers);
  const detailCount = randomInt(5, 15);
  const details = [];

  for (let i = 0; i < detailCount; i++) {
    details.push(generateDetailItem());
  }

  return {
    header: {
      distribution_center: distributionCenters[dcIndex],
      order_number: orderNumber,
      sscc: orderNumber,
      pallet_number: String(palletIndex + 1),
      stop_number: String(palletIndex + 1),
      delivery_date: generateDate(randomInt(0, 7)),
      order_date: generateDate(),
      store_name: storeName,
      store_number: storeNumber,
      store_address: `${streetNumber} ${street}, ${city}`,
      latitude: latLng.latitude,
      longitude: latLng.longitude,
      status: randomElement(statuses),
      local_route: randomElement(routes),
      national_route: '',
      operator_id: operator.id,
      operator_name: operator.name,
      pallet_type: randomElement(['FULL_PALLET', 'HALF_PALLET', 'QUARTER_PALLET']),
      delivery_driver_id: driver.id,
      delivery_driver_name: driver.name
    },
    detail: details
  };
}

function generateDCFile(dcIndex) {
  const palletsCount = randomInt(3, 8);
  const pallets = [];

  for (let i = 0; i < palletsCount; i++) {
    pallets.push(generatePallet(dcIndex, i));
  }

  return {
    pallet: pallets,
    meta: {
      log_sscc_r_request_id: pallets[0].header.order_number
    }
  };
}

const dataDir = path.join(__dirname, '..', 'src', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

console.log('Generating 100 distribution center JSON files...');

for (let i = 1; i <= 100; i++) {
  const dcData = generateDCFile(i - 1);
  const filePath = path.join(dataDir, `dc${i}.json`);
  fs.writeFileSync(filePath, JSON.stringify(dcData, null, 2));

  if (i % 10 === 0) {
    console.log(`Generated ${i}/100 files...`);
  }
}

console.log('✅ Successfully generated 100 DC files!');
console.log(`📊 Total unique reference numbers: ${usedReferenceNumbers.size}`);
console.log(`📊 Total unique UPCs: ${usedUPCs.size}`);
