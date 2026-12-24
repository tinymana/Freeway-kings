/** Geography: projection, regions, elevation. 1 world unit = 1 metre. x = east, z = south. */
export const ORIGIN = { lat: 33.75, lon: -117.95 };
const MLAT = 110922, MLON = 111320 * Math.cos((33.75 * Math.PI) / 180);
export const project = (lat: number, lon: number): [number, number] => [(lon - ORIGIN.lon) * MLON, -(lat - ORIGIN.lat) * MLAT];

export type Zone = 'hills' | 'suburb' | 'office' | 'industrial' | 'urban' | 'beach';
export interface Region { name: string; x: number; z: number; zone: Zone; area: 'South OC' | 'Central OC' | 'North OC' | 'Harbor' | 'Los Angeles' | 'South Bay' }
const R = (name: string, lat: number, lon: number, zone: Zone, area: Region['area']): Region => { const [x, z] = project(lat, lon); return { name, x, z, zone, area }; };
export const REGIONS: Region[] = [
  R('San Clemente', 33.43, -117.612, 'beach', 'South OC'), R('Dana Point', 33.467, -117.68, 'beach', 'South OC'),
  R('San Juan Capistrano', 33.505, -117.66, 'suburb', 'South OC'), R('Mission Viejo', 33.575, -117.665, 'suburb', 'South OC'),
  R('Laguna Niguel', 33.55, -117.7, 'suburb', 'South OC'), R('Laguna Hills', 33.605, -117.695, 'suburb', 'South OC'), R('Lake Forest', 33.637, -117.715, 'office', 'South OC'),
  R('Laguna Canyon', 33.59, -117.775, 'hills', 'South OC'), R('Rancho Santa Margarita', 33.64, -117.605, 'hills', 'South OC'),
  R('Irvine', 33.675, -117.79, 'office', 'Central OC'), R('Newport Beach', 33.64, -117.86, 'office', 'Central OC'),
  R('Costa Mesa', 33.67, -117.905, 'office', 'Central OC'), R('Santa Ana', 33.74, -117.86, 'urban', 'Central OC'), R('Tustin', 33.73, -117.81, 'suburb', 'Central OC'),
  R('Huntington Beach', 33.72, -117.985, 'suburb', 'Central OC'), R('Santiago Canyon', 33.755, -117.72, 'hills', 'North OC'), R('Santa Ana Canyon', 33.862, -117.71, 'hills', 'North OC'),
  R('Garden Grove', 33.775, -117.95, 'suburb', 'North OC'), R('Anaheim', 33.825, -117.91, 'urban', 'North OC'), R('Orange', 33.80, -117.84, 'suburb', 'North OC'),
  R('Buena Park', 33.86, -118.0, 'suburb', 'North OC'), R('Fullerton', 33.88, -117.89, 'suburb', 'North OC'), R('Tonner Canyon', 33.945, -117.875, 'hills', 'North OC'), R('Diamond Bar', 34.02, -117.815, 'suburb', 'North OC'),
  R('Seal Beach', 33.77, -118.08, 'suburb', 'Harbor'), R('Long Beach', 33.80, -118.17, 'urban', 'Harbor'), R('Port of Long Beach', 33.765, -118.22, 'industrial', 'Harbor'),
  R('Wilmington', 33.785, -118.27, 'industrial', 'Harbor'), R('Carson', 33.835, -118.25, 'industrial', 'Harbor'), R('Compton', 33.89, -118.2, 'urban', 'Harbor'), R('Cerritos', 33.87, -118.08, 'suburb', 'Harbor'),
  R('Torrance', 33.86, -118.33, 'suburb', 'South Bay'), R('Hawthorne', 33.915, -118.35, 'urban', 'South Bay'), R('LAX', 33.945, -118.385, 'industrial', 'South Bay'),
  R('Downey', 33.94, -118.12, 'suburb', 'Los Angeles'), R('South Central', 33.96, -118.27, 'urban', 'Los Angeles'), R('Commerce', 34.0, -118.155, 'industrial', 'Los Angeles'),
  R('Culver City', 34.005, -118.405, 'urban', 'Los Angeles'), R('Santa Monica', 34.025, -118.47, 'beach', 'Los Angeles'), R('Westwood', 34.055, -118.445, 'office', 'Los Angeles'),
  R('Sepulveda Pass', 34.11, -118.476, 'hills', 'Los Angeles'), R('Mid-City', 34.035, -118.34, 'urban', 'Los Angeles'), R('Downtown Los Angeles', 34.05, -118.25, 'urban', 'Los Angeles'),
  R('East Los Angeles', 34.035, -118.17, 'urban', 'Los Angeles'), R('Alhambra', 34.075, -118.11, 'suburb', 'Los Angeles'), R('El Monte', 34.07, -118.02, 'suburb', 'Los Angeles'), R('West Covina', 34.07, -117.91, 'suburb', 'Los Angeles'),
  R('Highland Park', 34.105, -118.195, 'suburb', 'Los Angeles'), R('Pasadena', 34.127, -118.15, 'suburb', 'Los Angeles'), R('Los Feliz', 34.115, -118.275, 'urban', 'Los Angeles'),
  R('Hollywood', 34.09, -118.31, 'urban', 'Los Angeles'), R('Cahuenga Pass', 34.125, -118.343, 'hills', 'Los Angeles'), R('Burbank', 34.17, -118.305, 'urban', 'Los Angeles'), R('Sherman Oaks', 34.155, -118.43, 'suburb', 'Los Angeles'),
];
export function regionAt(x: number, z: number): Region {
  let b = REGIONS[0], bd = Infinity;
  for (const r of REGIONS) { const d = (r.x - x) ** 2 + (r.z - z) ** 2; if (d < bd) { bd = d; b = r; } }
  return b;
}

/** Hand-placed spot elevations in metres (approximate), blended smoothly. */
const EL: [number, number, number][] = [
  [33.385, -117.583, 32], [33.411, -117.601, 30], [33.439, -117.622, 52], [33.447, -117.635, 78], [33.459, -117.656, 88], [33.467, -117.67, 42], [33.5, -117.661, 28], [33.52, -117.666, 45],
  [33.542, -117.673, 62], [33.559, -117.673, 86], [33.58, -117.672, 112], [33.598, -117.676, 118], [33.615, -117.708, 116], [33.644, -117.735, 88], [33.667, -117.753, 66], [33.69, -117.768, 42], [33.71, -117.782, 28],
  [33.733, -117.815, 30], [33.76, -117.862, 38], [33.8, -117.9, 44], [33.835, -117.94, 38], [33.866, -118.0, 26], [33.91, -118.07, 28], [33.95, -118.105, 36], [34.0, -118.15, 48], [34.02, -118.19, 78], [34.034, -118.221, 76],
  [34.055, -118.214, 92], [34.08, -118.224, 98], [34.11, -118.26, 122], [34.15, -118.283, 145], [34.185, -118.317, 175],
  [33.652, -117.761, 60], [33.663, -117.795, 28], [33.677, -117.843, 12], [33.687, -117.885, 11], [33.69, -117.92, 10], [33.72, -117.972, 9], [33.76, -118.022, 7], [33.774, -118.08, 5], [33.802, -118.12, 12], [33.815, -118.18, 14],
  [33.826, -118.23, 9], [33.85, -118.28, 11], [33.86, -118.32, 16], [33.89, -118.36, 21], [33.94, -118.369, 31], [33.98, -118.392, 22], [34.01, -118.417, 16], [34.04, -118.44, 48], [34.073, -118.466, 105], [34.097, -118.477, 190], [34.126, -118.4755, 335], [34.15, -118.468, 215], [34.16, -118.47, 200],
  [33.558, -117.686, 118], [33.574, -117.706, 140], [33.587, -117.733, 108], [33.592, -117.758, 92], [33.606, -117.787, 208], [33.623, -117.828, 176], [33.638, -117.856, 62], [33.655, -117.865, 28], [33.643, -117.9166, 24],
  [33.587, -117.61, 188], [33.63, -117.599, 282], [33.655, -117.625, 268], [33.672, -117.66, 206], [33.695, -117.692, 182], [33.714, -117.72, 142], [33.743, -117.718, 235], [33.78, -117.748, 230], [33.808, -117.7236, 408], [33.835, -117.71, 330], [33.866, -117.7165, 112], [33.8785, -117.6577, 136], [33.85, -117.814, 78], [33.848, -117.855, 62],
  [33.543, -117.785, 12], [33.564, -117.764, 42], [33.88, -117.88, 72], [33.925, -117.88, 112], [33.945, -117.875, 205], [33.984, -117.843, 262], [34.02, -117.815, 190], [34.045, -117.801, 268], [34.065, -117.806, 285], [34.071, -117.87, 170], [34.07, -117.96, 105], [34.065, -118.02, 86], [34.072, -118.1, 118], [34.068, -118.15, 128],
  [33.775, -117.95, 26], [33.772, -117.992, 14], [33.78, -117.835, 62], [33.854, -117.93, 46], [33.876, -118.1, 18], [33.875, -118.2, 17], [33.767, -118.21, 4], [33.8, -118.207, 5], [33.96, -118.17, 33], [34.035, -118.17, 80], [34.06, -118.165, 105],
  [33.75, -118.29, 14], [33.79, -118.282, 10], [33.93, -118.28, 34], [33.99, -118.28, 48], [34.038, -118.274, 72], [34.06, -118.25, 92], [34.09, -118.21, 112], [34.11, -118.18, 165], [34.119, -118.155, 205], [34.1275, -118.147, 238],
  [33.931, -118.39, 32], [33.914, -118.16, 28], [34.014, -118.488, 22], [34.03, -118.4, 32], [34.035, -118.33, 40], [34.08, -118.29, 98], [34.1, -118.317, 118], [34.1125, -118.336, 152], [34.128, -118.346, 226], [34.14, -118.365, 176], [34.155, -118.42, 192], [34.02, -118.05, 70],
];
const ELX = new Float64Array(EL.length), ELZ = new Float64Array(EL.length), ELH = new Float64Array(EL.length);
EL.forEach(([a, o, h], i) => { [ELX[i], ELZ[i]] = project(a, o); ELH[i] = h; });
/** Broad ground elevation before local hills or road grading. */
export function macroH(x: number, z: number): number {
  let w = 0, s = 0;
  for (let i = 0; i < ELX.length; i++) {
    const dx = ELX[i] - x, dz = ELZ[i] - z, d2 = dx * dx + dz * dz + 1300000;
    const k = 1 / (d2 * d2); w += k; s += k * ELH[i];
  }
  return s / w + 2.2 * Math.sin(x / 410 + z / 730) + 1.6 * Math.sin(z / 350 - x / 910);
}

const COAST: [number, number][] = ([[33.30, -117.49], [33.375, -117.578], [33.4, -117.6055], [33.42, -117.6215], [33.445, -117.6515], [33.4615, -117.686], [33.459, -117.715], [33.51, -117.76], [33.541, -117.786], [33.57, -117.838], [33.592, -117.876], [33.607, -117.93], [33.655, -118.005], [33.728, -118.09], [33.752, -118.13], [33.762, -118.185], [33.745, -118.2], [33.752, -118.24], [33.725, -118.265], [33.705, -118.29], [33.738, -118.41], [33.8, -118.396], [33.84, -118.392], [33.9, -118.423], [33.96, -118.454], [34.006, -118.494], [34.037, -118.55], [34.03, -118.7]] as [number, number][]).map(([a, b]) => project(a, b));
export const COASTLINE = COAST;
/** Signed distance to the coastline: positive on land, negative at sea. */
export function coastDist(x: number, z: number): number {
  let best = Infinity, sg = 1;
  for (let i = 0; i < COAST.length - 1; i++) {
    const [ax, az] = COAST[i], [bx, bz] = COAST[i + 1], dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    const ex = x - ax - dx * t, ez = z - az - dz * t, d = ex * ex + ez * ez;
    if (d < best - 1e-6) { best = d; sg = dx * ez - dz * ex > 0 ? 1 : -1; }
  }
  return Math.sqrt(best) * sg;
}
export function hash2(a: number, b: number): number { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
export function noise(x: number, y: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), f = x - xi, g = y - yi, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export const fbm = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 9) * 0.17;
export const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
