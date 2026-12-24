/** Performance parts. Effects feed sim/spec.ts; nothing here is a generic "performance score". */
export type PartCat = 'engine' | 'boost' | 'drivetrain' | 'chassis';
export interface PartLevel { name: string; price: number; note: string }
export interface PartDef { id: string; cat: PartCat; name: string; levels: PartLevel[]; need?: string }
const L = (name: string, price: number, note: string): PartLevel => ({ name, price, note });
export const PARTS: PartDef[] = [
  { id: 'intake', cat: 'engine', name: 'Air intake', levels: [L('Panel filter', 90, 'A little top-end air'), L('Cold air intake', 260, 'Better breathing up high'), L('Throttle bodies', 1900, 'Race-spec airflow')] },
  { id: 'exhaust', cat: 'engine', name: 'Exhaust', levels: [L('Cat-back', 420, 'Less back-pressure, 6 kg lighter'), L('Full 3-inch', 980, 'Loud, helps turbos spool'), L('Titanium race', 3200, '14 kg lighter')] },
  { id: 'header', cat: 'engine', name: 'Headers', levels: [L('4-1 header', 480, 'Top-end power'), L('Equal-length race', 1500, 'More, everywhere')] },
  { id: 'cams', cat: 'engine', name: 'Camshafts', levels: [L('Street cams', 650, 'Moves power up 300 rpm'), L('Race cams', 1700, 'Moves power up 700 rpm, weak down low')] },
  { id: 'pistons', cat: 'engine', name: 'Pistons', levels: [L('Forged pistons', 1400, 'Handles far more power'), L('Billet race set', 4200, 'Nearly unbreakable')] },
  { id: 'rods', cat: 'engine', name: 'Connecting rods', levels: [L('H-beam rods', 1100, 'Handles more torque and 400 more rpm')] },
  { id: 'fuel', cat: 'engine', name: 'Injectors and pump', levels: [L('High-flow set', 520, 'Fuel for up to 1.7x stock power'), L('Race fuel system', 1800, 'Fuel for up to 4x stock power')] },
  { id: 'ecu', cat: 'engine', name: 'ECU', levels: [L('Chip tune', 380, 'Sharper timing'), L('Standalone', 1900, 'Unlocks boost control and full timing')] },
  { id: 'cooling', cat: 'engine', name: 'Cooling', levels: [L('Aluminium radiator', 320, 'Runs cooler at speed'), L('Race cooling pack', 1100, 'Holds temperature flat out')] },
  { id: 'swap', cat: 'engine', name: 'Engine swap', levels: [L('Bigger donor engine', 5200, 'About 45% more displacement, 45 kg heavier')] },
  { id: 'turbo', cat: 'boost', name: 'Turbocharger', levels: [L('Small street turbo', 1900, '0.55 bar, quick to spool'), L('Mid-frame turbo', 4200, '1.0 bar, builds from the middle'), L('Big single', 8800, '1.6 bar, laggy, enormous'), L('Twin-turbo conversion', 13500, '1.5 bar with less lag, 35 kg')] },
  { id: 'super', cat: 'boost', name: 'Supercharger', levels: [L('Roots blower', 3900, '0.5 bar from idle, 25 kg')] },
  { id: 'inter', cat: 'boost', name: 'Intercooler', levels: [L('Street front-mount', 520, 'Denser charge, cooler running'), L('Race front-mount', 1500, 'Keeps power lap after lap')] },
  { id: 'clutch', cat: 'drivetrain', name: 'Clutch', levels: [L('Sport clutch', 380, 'Faster shifts'), L('Twin-plate', 1400, 'Fastest shifts, holds big torque')] },
  { id: 'flywheel', cat: 'drivetrain', name: 'Flywheel', levels: [L('Lightweight', 340, 'Engine revs more freely')] },
  { id: 'gearbox', cat: 'drivetrain', name: 'Gearbox', levels: [L('Close-ratio set', 1300, 'Unlocks gear spread and final drive'), L('Sequential 6-speed', 6200, 'Six ratios, near-instant shifts')] },
  { id: 'diff', cat: 'drivetrain', name: 'Differential', levels: [L('Limited-slip', 720, 'Puts power down out of corners'), L('Race LSD', 2100, 'Locks harder, a little more push')] },
  { id: 'susp', cat: 'chassis', name: 'Suspension', levels: [L('Sport springs', 340, '25 mm lower, less roll'), L('Coilovers', 1300, 'Adjustable height, springs, camber and toe'), L('Race dampers', 4300, 'Full control')] },
  { id: 'arb', cat: 'chassis', name: 'Anti-roll bars', levels: [L('Adjustable bars', 420, 'Tune understeer and oversteer')] },
  { id: 'brakes', cat: 'chassis', name: 'Brakes', levels: [L('Pads and lines', 260, 'Firmer and shorter stops'), L('Big brake kit', 1700, 'Adjustable bias'), L('Race calipers', 4400, 'Hardest stops')] },
  { id: 'tires', cat: 'chassis', name: 'Tires', levels: [L('Performance', 420, 'Good grip, wet or dry'), L('Sport', 880, 'Strong dry grip'), L('Semi-slick', 1700, 'Huge dry grip, poor in rain')] },
  { id: 'wheels', cat: 'chassis', name: 'Wheel width', levels: [L('+1 inch wide', 700, 'More rubber on the road'), L('Forged wide', 2400, 'Even more rubber, 10 kg lighter')] },
  { id: 'weight', cat: 'chassis', name: 'Weight reduction', levels: [L('Strip interior', 280, '4% lighter'), L('Carbon panels', 2200, '9% lighter'), L('Full race shell', 6800, '15% lighter')] },
  { id: 'brace', cat: 'chassis', name: 'Chassis bracing', levels: [L('Strut bars', 220, 'Quicker response'), L('Seam weld and cage', 2600, 'Rigid shell, 25 kg heavier')] },
];
export const partById = (id: string) => PARTS.find(p => p.id === id)!;
export type PartMap = Partial<Record<string, number>>; // id -> level (0 = stock)
export interface Setup { final: number; spread: number; ride: number; springF: number; springR: number; arbF: number; arbR: number; camber: number; toe: number; bias: number; boost: number }
export const STOCK_SETUP: Setup = { final: 1, spread: 1, ride: 0, springF: 1, springR: 1, arbF: 1, arbR: 1, camber: 0.5, toe: 0, bias: 0.62, boost: 1 };
/** Which purchased part unlocks each slider. */
export const SETUP_UI: { k: keyof Setup; name: string; min: number; max: number; step: number; need: [string, number]; fmt: (v: number) => string; hint: string }[] = [
  { k: 'boost', name: 'Boost', min: 0.5, max: 1.4, step: 0.05, need: ['ecu', 2], fmt: v => `${Math.round(v * 100)}%`, hint: 'More power, more heat, more risk' },
  { k: 'final', name: 'Final drive', min: 0.75, max: 1.3, step: 0.01, need: ['gearbox', 1], fmt: v => `${v.toFixed(2)}x`, hint: 'Higher accelerates harder, lower tops out faster' },
  { k: 'spread', name: 'Gear spread', min: 0.85, max: 1.15, step: 0.01, need: ['gearbox', 1], fmt: v => `${v.toFixed(2)}x`, hint: 'Lower packs the ratios closer together' },
  { k: 'ride', name: 'Ride height', min: -60, max: 20, step: 5, need: ['susp', 2], fmt: v => `${v} mm`, hint: 'Lower cuts roll and drag. Too low skips over bumps' },
  { k: 'springF', name: 'Front springs', min: 0.7, max: 2, step: 0.05, need: ['susp', 2], fmt: v => `${v.toFixed(2)}x`, hint: 'Stiffer front adds understeer' },
  { k: 'springR', name: 'Rear springs', min: 0.7, max: 2, step: 0.05, need: ['susp', 2], fmt: v => `${v.toFixed(2)}x`, hint: 'Stiffer rear adds oversteer' },
  { k: 'camber', name: 'Camber', min: 0, max: 4, step: 0.1, need: ['susp', 2], fmt: v => `-${v.toFixed(1)}°`, hint: 'Around -2° corners best. More hurts braking and launch' },
  { k: 'toe', name: 'Toe', min: -0.4, max: 0.4, step: 0.05, need: ['susp', 2], fmt: v => `${v.toFixed(2)}°`, hint: 'Out turns in faster, in is calmer. Both scrub speed' },
  { k: 'arbF', name: 'Front anti-roll bar', min: 0.5, max: 2, step: 0.05, need: ['arb', 1], fmt: v => `${v.toFixed(2)}x`, hint: 'Stiffer front adds understeer' },
  { k: 'arbR', name: 'Rear anti-roll bar', min: 0.5, max: 2, step: 0.05, need: ['arb', 1], fmt: v => `${v.toFixed(2)}x`, hint: 'Stiffer rear adds oversteer' },
  { k: 'bias', name: 'Brake balance', min: 0.45, max: 0.8, step: 0.01, need: ['brakes', 2], fmt: v => `${Math.round(v * 100)}% front`, hint: 'Too far rearward and it swaps ends' },
];
