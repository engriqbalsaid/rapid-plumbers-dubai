// All site photos. File names are descriptive and keyword-rich for image SEO.
const w = (file: string, alt: string) => ({ src: `/images/work/${file}.jpg`, alt });

export const IMG = {
  hero: w("plumber-fixing-under-sink-leak-dubai", "Rapid Plumbers Dubai plumber in green uniform fixing an under-sink leak"),
  about: w("professional-plumber-pipe-repair-dubai", "Professional plumber repairing a sink pipe in a Dubai home"),
  cta: w("plumber-repairing-kitchen-faucet-dubai", "Plumber repairing a kitchen faucet in a Dubai apartment"),
  emergency: w("emergency-plumber-dubai-24-7", "Emergency plumber in Dubai fixing a leak under a bathroom sink"),
  kitchenTap: w("kitchen-tap-repair-plumber-dubai", "Plumber repairing a kitchen tap in a Dubai apartment"),
  underSinkLeak: w("under-sink-pipe-leak-repair-dubai", "Plumber repairing a leaking pipe under a sink"),
  toiletCistern: w("toilet-flush-tank-repair-dubai", "Plumber repairing a toilet flush tank"),
  rainShower: w("rain-shower-head-installation-dubai", "Plumber installing a rain shower head"),
  handShower: w("hand-shower-hose-mixer-repair-dubai", "Plumber fitting a hand shower hose and mixer"),
  disposal: w("kitchen-sink-waste-disposal-installation-dubai", "Plumber installing a kitchen sink waste disposal unit"),
  washingMachine: w("washing-machine-water-connection-dubai", "Plumber connecting water supply to a washing machine"),
  waterHeater: w("water-heater-geyser-installation-dubai", "Plumber installing a wall-mounted water heater (geyser)"),
  poolPump: w("pool-pump-filter-plumbing-dubai", "Plumber servicing a swimming pool pump and filter"),
  waterFilter: w("under-sink-water-filter-installation-dubai", "Plumber installing an under-sink water filter"),
  drainMachine: w("drain-blockage-removal-machine-dubai", "Plumber clearing a blocked floor drain with a drain machine"),
  basinMixer: w("bathroom-basin-mixer-tap-repair-dubai", "Plumber fixing a bathroom basin mixer tap"),
  jetSpray: w("jet-spray-shattaf-installation-dubai", "Plumber installing a jet spray (shattaf) next to a toilet"),
  gardenTap: w("outdoor-garden-tap-leak-repair-dubai", "Plumber repairing a leaking outdoor garden tap"),
  kitchenPipe: w("kitchen-sink-pipe-repair-plumber-dubai", "Plumber repairing kitchen sink pipes"),
  sumpPump: w("basement-sump-pump-pipe-repair-dubai", "Plumber repairing sump pump pipework"),
  bathtubDrain: w("bathtub-drain-unblocking-dubai", "Plumber unblocking a bathtub drain"),
  doubleSink: w("double-sink-trap-blockage-removal-dubai", "Plumber clearing a blocked double kitchen sink trap"),
  supplyPipes: w("water-supply-pipe-leak-detection-dubai", "Plumber checking water supply pipes for leaks"),
  dishwasher: w("dishwasher-water-connection-plumber-dubai", "Plumber connecting a dishwasher water supply"),
} as const;

export type ImgKey = keyof typeof IMG;

// main = the card / page image for each service; extra = more photos shown as "our work".
export const SERVICE_IMG: Record<string, { main: ImgKey; extra: ImgKey[] }> = {
  "emergency-plumber": { main: "emergency", extra: ["sumpPump", "gardenTap", "underSinkLeak"] },
  "quick-fix-plumber": { main: "basinMixer", extra: ["doubleSink", "kitchenTap", "kitchenPipe"] },
  "hourly-plumber": { main: "kitchenPipe", extra: ["dishwasher", "washingMachine", "waterFilter"] },
  "drain-blockage-removal": { main: "drainMachine", extra: ["bathtubDrain", "doubleSink", "disposal"] },
  "leakage-repair": { main: "underSinkLeak", extra: ["gardenTap", "kitchenPipe", "handShower"] },
  "leak-detection": { main: "supplyPipes", extra: ["sumpPump", "underSinkLeak", "waterHeater"] },
  "tap-mixer-repair-installation": { main: "kitchenTap", extra: ["basinMixer", "gardenTap", "handShower"] },
  "shower-installation": { main: "rainShower", extra: ["handShower", "basinMixer"] },
  "toilet-repair": { main: "toiletCistern", extra: ["jetSpray", "basinMixer"] },
  "jet-spray-installation": { main: "jetSpray", extra: ["handShower", "toiletCistern"] },
  "buy-jet-spray": { main: "handShower", extra: ["jetSpray", "rainShower"] },
  "water-heater-installation": { main: "waterHeater", extra: ["supplyPipes", "underSinkLeak"] },
  "water-heater-service": { main: "waterHeater", extra: ["supplyPipes", "waterFilter", "washingMachine"] },
  "water-pump-repair": { main: "sumpPump", extra: ["poolPump", "supplyPipes"] },
};

// Photos for area pages (outdoor/villa jobs for villa communities).
const APARTMENT: ImgKey[] = ["kitchenTap", "basinMixer", "underSinkLeak", "toiletCistern", "rainShower", "drainMachine", "dishwasher", "washingMachine", "waterFilter", "bathtubDrain"];
const VILLA: Record<string, ImgKey[]> = {
  "palm-jumeirah": ["poolPump", "gardenTap", "waterHeater"],
  "emirates-hills": ["poolPump", "waterHeater", "supplyPipes"],
  "arabian-ranches": ["gardenTap", "poolPump", "kitchenTap"],
  mirdif: ["gardenTap", "kitchenPipe", "toiletCistern"],
  jumeirah: ["supplyPipes", "gardenTap", "underSinkLeak"],
  "dubai-hills-estate": ["rainShower", "waterHeater", "poolPump"],
};
export function areaImages(slug: string, index: number): ImgKey[] {
  return VILLA[slug] ?? [0, 1, 2].map((k) => APARTMENT[(index * 3 + k) % APARTMENT.length]);
}

export const HOME_GALLERY: ImgKey[] = ["kitchenTap", "toiletCistern", "rainShower", "drainMachine", "waterHeater", "waterFilter", "poolPump", "gardenTap"];
