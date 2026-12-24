/** Places you can pull into, pinned to real exits. Two POIs at most per exit (one per side of the freeway). */
export type PoiType = 'garage' | 'dealer' | 'gas' | 'meet';
export interface PoiDef { id: string; type: PoiType; name: string; road: string; exit: string; region: string }
const p = (id: string, type: PoiType, name: string, road: string, exit: string, region: string): PoiDef => ({ id, type, name, road, exit, region });
export const POIS: PoiDef[] = [
  p('home', 'garage', 'Your Garage', '5', '86', 'Mission Viejo'),
  p('budget', 'dealer', 'Crown Valley Cash Cars', '5', '86', 'Mission Viejo'),
  p('import', 'dealer', 'Euclid Import Exchange', '405', '12', 'Costa Mesa'),
  p('muscle', 'dealer', 'Katella Muscle Barn', '57', '2', 'Anaheim'),
  p('euro', 'dealer', 'Bison Euro Werks', '73', '13', 'Newport Beach'),
  p('salvage', 'dealer', 'Harbor Salvage Auction', '710', '3', 'Long Beach'),
  p('exotic', 'dealer', 'Sunset Exotics', '101', '8A', 'Hollywood'),
  p('garage-lb', 'garage', 'Willow Street Unit 9', '710', '3', 'Long Beach'),
  p('garage-la', 'garage', 'Alvarado Workshop', '101', '4B', 'Downtown Los Angeles'),
  p('garage-irv', 'garage', 'Euclid Storage Bay', '405', '12', 'Costa Mesa'),
  p('meet-sc', 'meet', 'Pico Parking Lot Meet', '5', '76', 'San Clemente'),
  p('meet-irv', 'meet', 'Spectrum Night Meet', '405', '1C', 'Irvine'),
  p('meet-tor', 'meet', 'Crenshaw Lot Meet', '405', '39', 'Torrance'),
  p('gas-sc', 'gas', 'Coast Gas', '5', '76', 'San Clemente'), p('gas-irv', 'gas', 'Jeffrey Gas', '405', '4', 'Irvine'),
  p('gas-lf', 'gas', 'El Toro Gas', '5', '91', 'Laguna Hills'), p('gas-hb', 'gas', 'Beach Blvd Gas', '405', '16', 'Huntington Beach'),
  p('gas-ana', 'gas', 'Katella Gas', '57', '2', 'Anaheim'), p('gas-lb', 'gas', 'Lakewood Gas', '405', '27', 'Long Beach'),
  p('gas-rsm', 'gas', 'Santa Margarita Gas', '241', '19', 'Rancho Santa Margarita'), p('gas-tor', 'gas', 'Crenshaw Gas', '405', '39', 'Torrance'),
  p('gas-dow', 'gas', 'Florence Gas', '710', '15', 'Downey'), p('gas-hol', 'gas', 'Sunset Gas', '101', '8A', 'Hollywood'),
  p('gas-sm', 'gas', 'Bundy Gas', '10W', '2B', 'Santa Monica'), p('gas-yl', 'gas', 'Weir Canyon Gas', '91', '39', 'Santa Ana Canyon'),
];
