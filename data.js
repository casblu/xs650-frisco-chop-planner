// Specs, sources and garage options for the 1979 Yamaha XS650 Frisco chop planner.
// Status: v = verified (two independent sources agree), 1 = single source, d = derived/calculated from sourced values, e = estimate (not verified).
export const SOURCES = {
  SM: { t: 'Yamaha XS650E (2F0) Service Manual, ch.7 Appendices, specifications (factory, 1978 model; the 1979 XS650F uses the same 2F0 frame and engine diagrams per CMSNL)', u: 'https://www.cmsnl.com/yamaha-xs650-1979-usa_model8641/partslist/' },
  MD: { t: 'moto-data.net: Yamaha XS 650F (1979) technical specifications', u: 'https://www.moto-data.net/yamaha/xs-650f-1979' },
  MCS: { t: 'motorcyclespecifications.com: Yamaha XS650 F (1979) (same text as moto-data; not counted separately)', u: 'https://motorcyclespecifications.com/yamaha-xs650-f-1979-specs/' },
  CMS79: { t: 'CMSNL: Yamaha XS650 1979 USA parts lists (diagrams labelled XS650D/E/E006501~/F, i.e. shared with the 1978 fiche)', u: 'https://www.cmsnl.com/yamaha-xs650-1979-usa_model8641/partslist/' },
  CMS78: { t: 'CMSNL: Yamaha XS650 1978 USA parts fiche (XS650D/E), OEM numbers used in the XS650 engine explorer', u: 'https://www.cmsnl.com/' },
  MIKES79: { t: 'MikesXS: 1979 Yamaha XS650F parts (VIN / frame number from 2F0-020101)', u: 'https://www.mikesxs.net/motorcycles/Yamaha/xs650/XS650F/1979?p=46' },
  WIKI: { t: 'Wikipedia: Yamaha XS650 (35 mm forks from mid-1977)', u: 'https://en.wikipedia.org/wiki/Yamaha_XS650' },
  TCSPR: { t: 'TC Bros: Moto Iron Springer Front End for Yamaha XS650', u: 'https://tcbros.com/products/moto-iron-springer-front-end-for-yamaha-xs650' },
  TCKIT: { t: 'TC Bros: Yamaha XS650 Springer Conversion Kit with Steering Neck Bearings (SKU 113-0061)', u: 'https://tcbros.com/products/yamaha-xs650-springer-conversion-kit-with-steering-neck-bearings' },
  LBSTR: { t: 'Lowbrow Customs: Motorcycle Springers (Straton springer 16/18/20/22/24 in lengths)', u: 'https://www.lowbrowcustoms.com/collections/motorcycle-springers' },
  LBSTR18: { t: 'Lowbrow Customs Straton Springer, 18 in (Std.), Black (product listing)', u: 'https://shop.com/products/8187934933039/straton-springer-front-end-18-length-std-black' },
  TCHT: { t: 'TC Bros: Weld-On Hardtail Kit for 1970-1983 Yamaha XS650 (SKU 103-0001)', u: 'https://tcbros.com/products/tc-bros-yamaha-xs650-weld-on-hardtail-frame' },
  TCHTI: { t: 'TC Bros: XS650 Weld-On Hardtail installation instructions (PDF)', u: 'https://media.tcbroschoppers.com/instructions/Yamaha%20XS%20650%20Weld-On%20Hardtail%20Installation%20Instructions.pdf' },
  LBAPE8: { t: 'Lowbrow Customs: 8 inch Black Mini Apes Handlebars (listing with dimension table)', u: 'https://shop.com/products/4342763618351/8-inch-black-mini-apes-handlebars-for-harley-davidson' },
  TCAPE8: { t: 'TC Bros 1" Narrow Mini Apes, 8" Black Dimpled, MPN 101-0102 (Amazon listing)', u: 'https://www.amazon.com/TC-Bros-Narrow-Mini-Handlebars/dp/B00OQTF96G' },
  TCAPE8B: { t: 'HD Parts (JP): TC Bros narrow mini ape, 8 in, dimpled, black, item 101-0102 (0.109 in wall)', u: 'https://www.hd-parts.jp/c/harley_maker/harley_maker_tcbros/tcbros_handlebar/101-0102' },
  BWAPE: { t: 'RevZilla: Biltwell Apes 1" Handlebars (12 in rise, MFR 6004-2012 black smooth)', u: 'https://www.revzilla.com/motorcycle/biltwell-apes-1-handlebars' },
  BWDRAG: { t: 'FortNine: Biltwell Zero Drag 1" Handlebar, part 6017-2012', u: 'https://fortnine.ca/en/biltwell-1-zero-drag-handlebar' },
  BWDRAG2: { t: 'Dennis Kirk: Biltwell Chrome 1 in. Zero Drag Handlebars, mfg 6017-1052', u: 'https://www.denniskirk.com/item-details/pfp5904266' },
  LBTBAR: { t: 'Lowbrow Customs: T-Bars Handlebars, 10 in and 12 in rise, 1 in (listed alongside the mini apes)', u: 'https://shop.com/products/4342763618351/8-inch-black-mini-apes-handlebars-for-harley-davidson' },
  MIDTANK: { t: 'TC Bros: Mid-USA 2 Gallon Wassell-Style Peanut Gas Tank (105-0124 / 105-0125 / 105-0126)', u: 'https://tcbros.com/products/2-gal-wassell-peanut-bobber-tank-mid-tunnel-screw-in-cap' },
  LBPNUT: { t: 'Lowbrow Customs: P-Nut Frisco Shallow Tunnel Gas Tank, 2 gallon', u: 'https://shop.com/products/4342491775023/p-nut-frisco-shallow-tunnel-gas-tank-2-gallon' },
  TCEXH: { t: 'TC Bros: Yamaha XS650 Builder Exhaust Kit, 1.5 in diameter', u: 'https://tcbros.com/products/tc-bros-yamaha-xs650-builder-exhaust-kit-1-5-inch-diameter' },
  CWFISH: { t: 'Chopper Warehouse: 1-3/4" Muffler Fishtail Exhaust Tip Set', u: 'https://chopperwarehouse.com/products/fishtail-exhaust-tip-set' },
  TCBOX: { t: 'TC Bros Chopper Battery & Electronics Box Kit, 104-0005 (dealer listing with dimensions)', u: 'https://hirevzgarage.com/products/104-0005' },
  TCBOX2: { t: 'LiveTheGnar: TC Bros. Chopper Battery & Electronics Box Kit', u: 'https://livethegnar.com/products/tc-bros-chopper-battery-electronics-box-kit' },
  MIWHL: { t: 'TC Bros: Moto Iron 40 Spoke 21" x 2.15" Front Chopper Spool Wheel (SKU 115-0028)', u: 'https://tcbros.com/products/moto-iron-40-spoke-21-x-215-chopper-spool-wheel' },
  MIWHL2: { t: 'HireVZ Garage: TC Bros Chrome Front 40 Spoke Spool Hub Wheel 21 x 2.15 (115-0028)', u: 'https://hirevzgarage.com/products/115-0028' },
  FDC: { t: 'Throttle Addiction: Firestone Deluxe Champion 4.00 x 18 (Coker), size data', u: 'https://www.throttleaddiction.com/products/firestone-deluxe-champion-motorcycle-tire-4-00-x-18' },
  AVON: { t: 'American Moto Tire: Avon Speedmaster MKII 3.00-21 57S front, tube type', u: 'https://www.americanmototire.com/street-cruiser-touring/avon-speedmaster-rib-3.00-21-57s-front-1659401-90000000611-mc.html' },
  AVON2: { t: 'DRIVEN Powersports: Avon 3.00-21 (57S) Speedmaster AM6 (1659401)', u: 'https://www.drivenpowersports.ca/products/avon-3-00-21-57s-fr-speedmaster-am6-reinf-1659401-1659401' },
  TCCOL: { t: 'TC Bros: XS650 Chopper & Bobber Parts (6-1/4" spun steel fender, Hardtail Rigid Mount Solo Seat, solo seat spring mounts)', u: 'https://tcbros.com/collections/xs650-chopper-bobber-parts' },
  JSMID: { t: 'Beck Built Fab: JumpStreet Customs XS650 Drum Brake Mid Controls', u: 'https://www.beckbuiltfab.com/product/xs650-drum-brake-mid-controls' },
  XSCMID: { t: 'xs650chopper.com: Cantilevered mid controls for the XS650', u: 'https://xs650chopper.com/cantilevered-mid-controls-for-the-xs650/' },
  CALC: { t: 'Calculated in this planner from the sourced values (steering geometry solver)', u: '' },
};

// Option catalogue for the parts garage
export const OPTIONS = {
  front: { label: 'Front end', items: [
    { id: 'spr0', name: 'Springer, stock length (Moto Iron for XS650)', short: 'Springer std' },
    { id: 'spr2', name: 'Springer, +2 in over (Straton 20 in)', short: 'Springer +2' },
    { id: 'spr4', name: 'Springer, +4 in over (Straton 22 in)', short: 'Springer +4' },
    { id: 'spr6', name: 'Springer, +6 in over (Straton 24 in)', short: 'Springer +6' },
    { id: 'tele', name: 'Stock XS650 35 mm hydraulic fork', short: 'Stock hydraulic' } ] },
  bars: { label: 'Bars', items: [
    { id: 'ape8', name: '8 in mini apes, 1 in', short: '8" apes' },
    { id: 'ape12', name: '12 in apes, 1 in', short: '12" apes' },
    { id: 'drag', name: 'Drag bars, 1 in', short: 'Drag bars' },
    { id: 'tbar', name: 'T-bars, 10 in', short: 'T-bars' } ] },
  tank: { label: 'Tank', items: [
    { id: 'pnLow', name: 'Peanut, low tunnel (sits low on the backbone)', short: 'Peanut low' },
    { id: 'pnFrisco', name: 'Peanut, Frisco high mount', short: 'Peanut Frisco' },
    { id: 'stock', name: 'Stock XS650F tank, 4.0 gal', short: 'Stock tank' } ] },
  seat: { label: 'Seat', items: [ { id: 'solo', name: 'Solo seat on springs', short: 'Solo' }, { id: 'kq', name: 'King-queen with sissy bar', short: 'King-queen' } ] },
  fender: { label: 'Rear fender', items: [ { id: 'bob', name: 'Bobbed', short: 'Bobbed' }, { id: 'full', name: 'Full-length (stock style)', short: 'Full' } ] },
  exhaust: { label: 'Exhaust', items: [ { id: 'drag', name: 'Drag pipes', short: 'Drag pipes' }, { id: 'fish', name: 'Fishtails', short: 'Fishtails' }, { id: 'shot', name: 'Shotgun (stacked, right side)', short: 'Shotgun' } ] },
  wheel: { label: 'Front wheel', items: [ { id: '21', name: '21 in spool, 3.00-21', short: '21"' }, { id: '19', name: '19 in, 3.50-19 (stock size)', short: '19"' } ] },
  rear: { label: 'Rear end', items: [ { id: 'ht', name: 'Weld-on hardtail (+3 in stretch)', short: 'Hardtail' }, { id: 'sa', name: 'Stock swingarm + shocks', short: 'Swingarm' } ] },
};
export const PRESET = { front: 'spr0', bars: 'ape8', tank: 'pnLow', seat: 'solo', fender: 'bob', exhaust: 'drag', wheel: '21', rear: 'ht' };

const S = (k, v, st, s, note) => ({ k, v, st, s: s || [], note });
// Spec cards. Some depend on the selected option (functions of cfg).
export const SPECS = {
  frame: { sys: 'Frame', name: 'Frame (stock 2F0 double cradle, black)', fn: 'The XS650 front half of the frame (neck, backbone, double downtubes and lower rails) is kept. The engine is a stressed member between the rails.', specs: [
    S('Frame design', 'Double cradle, high-tensile steel', 'v', ['SM', 'MCS']),
    S('Steering head bearings', 'Stock: 19 x 1/4 in balls upper and lower. Springer: converted to 1 in stem bearings (TC Bros 113-0061)', '1', ['SM', 'TCKIT']),
    S('Frame tube', '1-1/8 in OD (stock XS650 frame tube size, per TC Bros)', '1', ['TCHT']),
    S('Stock rake / trail', '27° / 115 mm (4.53 in)', '1', ['SM'], 'Service-manual value for the 2F0 frame; the 1979 F uses the same FRAME diagram on CMSNL.'),
    S('Frame number (1979 XS650F)', 'From 2F0-020101', '1', ['MIKES79']),
    S('Finish', 'Gloss black powder coat (planner choice)', 'e'),
    S('OEM part number', 'Frame is serialised; not sold as a stock part number here', 'e') ] },
  rearHT: { sys: 'Frame', name: 'Weld-on hardtail (TC Bros, XS650)', fn: 'Replaces the swingarm and shocks with a rigid rear section welded to the stock frame.', specs: [
    S('Part number', 'TC Bros 103-0001', '1', ['TCHT']),
    S('Fits', '1970-1983 Yamaha XS650', '1', ['TCHT']),
    S('Stretch', '3 in', '1', ['TCHT']),
    S('Ground clearance', '5 in', '1', ['TCHT']),
    S('Tubing', '1-1/8 in x 0.120 in wall steel', '1', ['TCHT']),
    S('Axle plates', '3/8 in steel with integrated fender mounting hole', '1', ['TCHT']),
    S('Rear wheel', 'Uses the stock XS650 rear wheel, tire, spacers and chain adjusters', '1', ['TCHT']),
    S('Install note', 'Weld-on; read the TC Bros instructions before cutting', '1', ['TCHTI']),
    S('Finish', 'Black powder coat to match', 'e') ] },
  rearSA: { sys: 'Frame', name: 'Stock swingarm', fn: 'Stock rear suspension: steel swingarm pivoting behind the gearbox.', specs: [
    S('Pivot shaft OD', '16 mm (0.63 in)', '1', ['SM']),
    S('Free play limit', '1 mm', '1', ['SM']),
    S('Length (pivot to axle)', 'About 20.5 in, drawn', 'e'),
    S('OEM part number', 'Not captured; look up on the 1979 FRAME/REAR ARM diagram (CMSNL)', 'e', ['CMS79']) ] },
  shocks: { sys: 'Frame', name: 'Rear shocks (stock)', fn: 'Oil-damped coil-over shocks, only with the swingarm.', specs: [
    S('Shock travel', '80 mm (3.15 in)', '1', ['SM']),
    S('Spring free / set length', '226 mm / 201 mm', '1', ['SM']),
    S('Spring wire x coil dia.', '7.5 mm x 60.5 mm', '1', ['SM']),
    S('Eye-to-eye length', 'About 13 in, drawn', 'e') ] },
  engTop: { sys: 'Engine', name: 'Cylinders, head & cam cover', fn: '653 cc air-cooled SOHC parallel twin, 360° crank, cylinders inclined forward.', specs: [
    S('Displacement', '653 cc (39.8 cu in)', 'v', ['SM', 'MD']),
    S('Bore x stroke', '75 x 74 mm', 'v', ['SM', 'MD']),
    S('Engine model', '2F0', '1', ['SM']),
    S('Cylinder (OEM)', '306-11310-01', '1', ['CMS78', 'CMS79'], 'Number from the 1978 fiche; CMSNL shows the 1979 F on the same CYLINDER diagram.'),
    S('Cylinder head (OEM)', '5V4-11101-00', '1', ['CMS78', 'CMS79']),
    S('Spark plug', 'NGK BP7ES', '1', ['SM']),
    S('Finish', 'Natural aluminium fins, black barrels optional', 'e') ] },
  engCase: { sys: 'Engine', name: 'Crankcase & covers', fn: 'Horizontally split aluminium crankcase. Left side: alternator and final-drive sprocket. Right side: primary gears and wet clutch under the clutch cover.', specs: [
    S('Crankcase assembly (OEM)', '306-15100-03', '1', ['CMS78', 'CMS79']),
    S('Right cover, clutch side (OEM)', '4E3-15421-00', '1', ['CMS78']),
    S('Left cover (OEM)', '584-15411-00', '1', ['CMS78']),
    S('Primary reduction', '72/27 (2.666), spur gear', '1', ['SM']),
    S('Lubrication', 'Wet sump: no external oil tank', 'v', ['SM', 'MCS']),
    S('Oil capacity', '2.5 L (2.6 US qt)', '1', ['MD']) ] },
  trans: { sys: 'Engine', name: 'Transmission (5-speed, in the cases)', fn: 'Constant-mesh 5-speed gearbox behind the crank in the same cases (unit construction). The chopper keeps it as-is.', specs: [
    S('Gears', '5-speed constant mesh', 'v', ['SM', 'MCS']),
    S('Main axle (OEM)', '306-17411-03', '1', ['CMS78']),
    S('Drive axle (OEM)', '256-17421-02', '1', ['CMS78']),
    S('Shift drum (OEM)', '306-18540-00', '1', ['CMS78']) ] },
  carbs: { sys: 'Engine', name: 'Twin Mikuni BS38 carbs', fn: 'Constant-velocity carbs; the planner shows short velocity stacks instead of the stock airbox.', specs: [
    S('Carbs', 'Mikuni BS38 x 2', 'v', ['MCS', 'SM']),
    S('Left / right carb (OEM)', '2F0-14901-00 / 2F0-14902-00', '1', ['CMS78', 'CMS79']),
    S('Velocity stacks', 'Aftermarket; rejetting needed', 'e') ] },
  exhaust: { sys: 'Exhaust', name: 'Exhaust', fn: '', specs: [] },
  front: { sys: 'Front end', name: 'Front end', fn: '', specs: [] },
  bars: { sys: 'Controls', name: 'Handlebars', fn: '', specs: [] },
  handCtl: { sys: 'Controls', name: 'Hand controls, grips & wiring', fn: 'Throttle, clutch and front brake levers on the bar. Wiring is run inside the bars where they are drilled.', specs: [
    S('Stock XS650 bar diameter', '7/8 in', 'e', [], 'Stock XS650 controls are for 7/8 in bars; all bar options here are 1 in, so 1 in controls are needed.'),
    S('Bar options here', '1 in diameter', 'v', ['LBAPE8', 'TCAPE8']),
    S('Cables', 'Longer than stock needed with apes', '1', ['BWAPE']),
    S('Finish', 'Black levers, black grips', 'e') ] },
  midCtl: { sys: 'Controls', name: 'Mid controls (high mids)', fn: 'Foot pegs, brake pedal and shifter moved to mid position, mounted high on the lower frame rails.', specs: [
    S('Example kit', 'JumpStreet Customs XS650 Drum Brake Mid Controls (no part number published)', '1', ['JSMID']),
    S('Construction', 'CNC laser cut, TIG welded, shipped raw steel; bolt-on', '1', ['JSMID']),
    S('Mount style', 'Bolt or weld to the bottom frame rail (common XS650 mids)', '1', ['XSCMID']),
    S('Peg height', 'About 12.5 in off the ground, drawn', 'e'),
    S('Finish', 'Black', 'e') ] },
  tank: { sys: 'Fuel', name: 'Gas tank', fn: '', specs: [] },
  seat: { sys: 'Seat', name: 'Seat', fn: '', specs: [] },
  fender: { sys: 'Body', name: 'Rear fender', fn: '', specs: [] },
  fWheel: { sys: 'Wheels & tires', name: 'Front wheel & tire', fn: '', specs: [] },
  rWheel: { sys: 'Wheels & tires', name: 'Rear wheel & tire (stock 18 in)', fn: 'Stock XS650 rear wheel with a vintage-pattern 4.00-18 tire.', specs: [
    S('Stock tire size', '4.00H18 4PR', 'v', ['SM', 'MD']),
    S('Stock rim', '2.15 x 18 in', '1', ['SM']),
    S('Tire drawn', 'Firestone Deluxe Champion 4.00-18: 26.57 in overall diameter, 4.25 in section, 2.15 in rim, tube type', '1', ['FDC']),
    S('Wheel bearings', '6305Z left, 6304Z right', '1', ['SM']),
    S('Tire pressure (stock)', '28 psi', '1', ['SM']) ] },
  rBrake: { sys: 'Brakes', name: 'Rear drum brake (stock)', fn: 'Stock leading-trailing drum on the right side of the rear hub.', specs: [
    S('Type', 'Drum, leading-trailing', '1', ['SM']),
    S('Drum ID', '180 mm (7.09 in)', '1', ['SM']),
    S('Shoe dia. x width', '180 x 30 mm', '1', ['SM']),
    S('Lining thickness / limit', '4 mm / 2 mm', '1', ['SM']) ] },
  fBrake: { sys: 'Brakes', name: 'Front disc brake (stock fork only)', fn: 'Stock single front disc, only with the stock hydraulic fork.', specs: [
    S('Disc size', '298 mm x 7.0 mm', '1', ['SM'], 'moto-data lists twin 267 mm discs for the 1979 F; that conflicts with the service manual. Check the bike.'),
    S('Caliper bore', '38.18 mm', '1', ['SM']),
    S('Master cylinder bore', '14.0 mm', '1', ['SM']) ] },
  drive: { sys: 'Drive', name: 'Final drive chain & sprockets', fn: 'Chain final drive on the left side.', specs: [
    S('Sprockets', '17T front / 34T rear (2.00)', '1', ['SM']),
    S('Front sprocket (OEM)', '938-55171-29', '1', ['CMS78']),
    S('Chain', '50 (530) HDS, 5/8 in pitch, 103 links + joint (stock)', '1', ['SM']),
    S('Hardtail', 'Stock chain adjusters reused; chain length changes with the 3 in stretch', 'e', ['TCHT']) ] },
  battery: { sys: 'Electrics', name: 'Battery box & electronics "oil tank"', fn: 'The XS650 is wet sump, so the round "oil tank" is a dummy that hides the regulator, rectifier and fuses. Battery box sits under the seat.', specs: [
    S('Kit', 'TC Bros Chopper Battery & Electronics Box Kit 104-0005', 'v', ['TCBOX', 'TCBOX2']),
    S('Battery box', '4-1/4 in deep x 5-1/2 in tall x 5-7/8 in wide; fits the stock 12N14-type battery', '1', ['TCBOX']),
    S('Electronics tank', '4-1/2 in dia. x 8 in long with caps', '1', ['TCBOX']),
    S('Stock battery', '12 V 14 Ah (Yuasa Y14L-A2)', '1', ['SM']),
    S('Finish', 'Black', 'e') ] },
  headlight: { sys: 'Electrics', name: 'Headlight', fn: 'Small chopper headlight on the lower fork bracket.', specs: [
    S('Size', '5-3/4 in round, drawn', 'e'),
    S('Part number', 'None chosen yet', 'e'),
    S('Finish', 'Black shell', 'e') ] },
  tail: { sys: 'Electrics', name: 'Tail light & plate', fn: 'Small tail light with side plate mount on the fender.', specs: [
    S('Size', 'About 3 in, drawn', 'e'),
    S('Part number', 'None chosen yet', 'e') ] },
};

// Option-dependent spec cards
export function dynSpecs(id, cfg, G) {
  const r = (x) => x.toFixed(1);
  if (id === 'front') {
    if (cfg.front === 'tele') return { name: 'Stock XS650 35 mm hydraulic fork', fn: 'Stock telescopic fork with oil damper and coil springs.', specs: [
      S('Type', 'Telescopic, oil damper + coil spring', '1', ['SM']),
      S('Inner tube OD', '35 mm', 'v', ['SM', 'WIKI']),
      S('Travel', '150 mm (5.9 in)', '1', ['SM']),
      S('Spring free length', '482 mm', '1', ['SM']),
      S('Oil per leg', '169 cc, 10W', '1', ['SM']),
      S('Rake / trail (this build)', r(G.rake) + '° / ' + r(G.trail) + ' in', 'd', ['CALC', 'SM']) ] };
    const over = { spr0: 0, spr2: 2, spr4: 4, spr6: 6 }[cfg.front];
    const base = [
      S('Fork', over === 0 ? 'Moto Iron springer for XS650, stock length, black: TC Bros 113-0002 (chrome 113-0003; -2 in under 113-0060 black)' : 'Lowbrow Customs Straton springer, ' + (18 + over) + ' in length (+' + over + ' in over std.), black', '1', over === 0 ? ['TCSPR'] : ['LBSTR']),
      S('Lengths offered', 'Moto Iron: stock or -2 in only. Straton: 16, 18 (std), 20, 22, 24 in', 'v', ['TCSPR', 'LBSTR']),
      S('Over-stock in this build', over === 0 ? 'Stock length' : '+' + over + ' in', '1', over === 0 ? ['TCSPR'] : ['LBSTR']),
      S('Neck conversion', 'TC Bros 113-0061 kit: metric-to-SAE races for the 1 in Harley-style springer stem, riser spacing 4-3/4 in c-c; listed for Moto Iron, Paughco, DNA, Mid-USA', '1', ['TCKIT'], over ? 'Straton is not on the TC Bros fit list; confirm the stem with Lowbrow.' : ''),
      S('Rake / trail effect', 'Rake ' + r(G.rake) + '° (stock frame 27°), trail ' + r(G.trail) + ' in. Each 2 in of extra length lifts the neck and adds rake (planner solver).', 'd', ['CALC', 'SM']),
      S('Spring rates', 'Not published by TC Bros or Lowbrow', 'e'),
      S('Rocker design', over === 0 ? 'Rockers on one-piece rear legs; front legs 1 in diameter' : 'Mirror-image rockers, single castle-nut axle, built-in brake stay; 1 in Timken tapered bearings', '1', over === 0 ? ['TCSPR'] : ['LBSTR18']),
      S('Axle', over === 0 ? '3/4 in (Harley wide-glide pattern spacers included)' : 'Single castle-nut axle (size not stated on listing)', over === 0 ? '1' : 'e', over === 0 ? ['TCSPR'] : ['LBSTR18']),
      S('Wheel & brake', 'Stock XS650 wheel, brake, headlight, bars and fender do not fit; uses Harley-pattern parts', '1', ['TCSPR']),
      S('Finish', 'Black powder coat (also chrome)', 'v', ['TCSPR', 'LBSTR']),
      S('Spring and rocker geometry drawn', 'Proportions from product photos', 'e') ];
    return { name: over === 0 ? 'Springer fork, stock length' : 'Springer fork, +' + over + ' in over', fn: 'Harley-style springer: rigid rear legs, sprung front legs and rockers that carry the axle.', specs: base };
  }
  if (id === 'bars') {
    const m = {
      ape8: { name: '8 in mini ape hangers, 1 in, black', specs: [
        S('Part number', 'TC Bros 101-0102 (8 in, dimpled, black); 101-0101 smooth', 'v', ['TCAPE8', 'TCAPE8B']),
        S('Rise', '8 in', 'v', ['TCAPE8', 'LBAPE8']),
        S('Diameter', '1 in (clamp and controls 1 in)', 'v', ['TCAPE8', 'LBAPE8']),
        S('Wall', '0.109 in steel, CNC mandrel bent', 'v', ['TCAPE8', 'TCAPE8B']),
        S('Width / center / pullback (drawn)', '28.5 in / 5.5 in / 6 in (Lowbrow 8 in mini ape table; TC narrow width not published)', '1', ['LBAPE8']),
        S('Dimples', 'Dimpled for stock Harley switches, or smooth', 'v', ['TCAPE8', 'LBAPE8']),
        S('Knurling', 'Not listed', 'e'),
        S('Wiring', 'Not pre-drilled per listings; drill for internal wiring', 'e'),
        S('Finish', 'Black', 'v', ['TCAPE8', 'LBAPE8']) ] },
      ape12: { name: '12 in ape hangers, 1 in, black', specs: [
        S('Part number', 'Biltwell 6004-2012 (black, smooth); chrome 6004-1052', '1', ['BWAPE']),
        S('Rise / width / pullback', '12 in / 32 in / 2 in', '1', ['BWAPE']),
        S('Center width', '4-3/4 in', '1', ['BWAPE']),
        S('Tube', '1 in OD x 0.120 in wall 4130 chromoly', '1', ['BWAPE']),
        S('Knurling', 'May or may not be knurled (production change)', '1', ['BWAPE']),
        S('Dimples', 'Dimpled option fits 1982-up H-D controls', '1', ['BWAPE']) ] },
      drag: { name: 'Drag bars, 1 in', specs: [
        S('Part number', 'Biltwell Zero Drag 1 in: 6017-2012 (black) / 6017-1052 (chrome)', '1', ['BWDRAG', 'BWDRAG2']),
        S('Width drawn', '30 in, flat', 'e'),
        S('Mount', 'Needs risers; drawn on 4 in risers', 'e') ] },
      tbar: { name: 'T-bars, 10 in rise', specs: [
        S('Product', 'Lowbrow Customs T-Bars, 10 in rise, 1 in (12 in also offered)', '1', ['LBTBAR']),
        S('Part number', 'Not captured', 'e'),
        S('Width drawn', '30 in', 'e') ] },
    }[cfg.bars];
    return { name: m.name, fn: 'Bars clamp to the 4-3/4 in risers on the springer top clamp.', specs: m.specs };
  }
  if (id === 'tank') {
    const m = {
      pnLow: { name: 'Peanut tank, low tunnel, black', fn: 'Wassell-style peanut with a low tunnel so the tank sits down on the backbone.', specs: [
        S('Part number', 'Mid-USA via TC Bros 105-0124 (low tunnel)', '1', ['MIDTANK']),
        S('Capacity', '2.3 gal (low tunnel); peanuts are about 2 gal', 'v', ['MIDTANK', 'LBPNUT']),
        S('Size', '17 in tab-to-tab, 8-1/2 in wide, tunnel 2-1/8 in wide x 2 in deep', '1', ['MIDTANK']),
        S('Petcock ports', '3/8 in or 1/4 in threaded', '1', ['MIDTANK']),
        S('Mount', 'Base about even with the backbone centerline; tabs welded to the XS650 backbone', '1', ['MIDTANK']),
        S('Finish', 'Gloss black paint', 'e') ] },
      pnFrisco: { name: 'Peanut tank, Frisco high mount, black', fn: 'Frisco mount: tank raised on top of the backbone so the frame shows underneath.', specs: [
        S('Example tanks', 'Lowbrow P-Nut Frisco shallow tunnel 2 gal; Mid-USA high tunnel 105-0126 (2 gal)', '1', ['LBPNUT', 'MIDTANK']),
        S('Capacity', '2 gal', 'v', ['LBPNUT', 'MIDTANK']),
        S('Construction', '19-gauge steel, two 1/4 in NPT petcock bungs (Lowbrow)', '1', ['LBPNUT']),
        S('Finish', 'Gloss black paint', 'e') ] },
      stock: { name: 'Stock XS650F tank', fn: 'The original tank, for comparison.', specs: [
        S('Capacity', '15 L (4.0 US gal)', 'v', ['SM', 'MD']),
        S('OEM part number', 'See the 1979 FUEL TANK XS650F diagram (not captured)', 'e', ['CMS79']) ] },
    }[cfg.tank];
    return m;
  }
  if (id === 'seat') return cfg.seat === 'solo' ? { name: 'Solo seat on springs', fn: 'Rigid-frame solo seat with weld-on spring mounts.', specs: [
      S('Example', 'TC Bros Hardtail Rigid Mount Solo Seat, Black Diamond; TC Bros Weld-On Solo Seat Spring Mounts', '1', ['TCCOL']),
      S('Part number', 'Not captured', 'e'),
      S('Seat height', r(G.seatH) + ' in (this build)', 'd', ['CALC']) ] }
    : { name: 'King-queen seat & sissy bar', fn: 'Two-up stepped seat with a short sissy bar.', specs: [
      S('Product', 'None chosen; drawn generic', 'e'), S('Seat height', r(G.seatH) + ' in (this build)', 'd', ['CALC']) ] };
  if (id === 'fender') return { name: cfg.fender === 'bob' ? 'Bobbed rear fender' : 'Full-length rear fender', fn: 'Spun steel fender bolted to the hardtail axle plates.', specs: [
      S('Example', 'TC Bros 6-1/4 in wide spun steel fender; TC Bros sells a fender radiused for 16 or 18 in vintage tires with the hardtail', 'v', ['TCCOL', 'TCHT']),
      S('Width', '6-1/4 in', '1', ['TCCOL']),
      S('Coverage drawn', cfg.fender === 'bob' ? 'About 95° of the tire' : 'About 160° of the tire', 'e'),
      S('Front fender', 'Removed (Frisco style)', 'e') ] };
  if (id === 'exhaust') {
    const m = {
      drag: ['Drag pipes, black', [S('Built from', 'TC Bros XS650 Builder Exhaust Kit: 1.5 in, 16 gauge mild steel, 3 in centerline radius bends, 1/4 in flanges for the stock head', '1', ['TCEXH']), S('Length drawn', 'Ends just behind the rear axle line', 'e'), S('Finish', 'Black ceramic coating', 'e')]],
      fish: ['Fishtail exhaust', [S('Pipes', 'TC Bros builder kit, 1.5 in', '1', ['TCEXH']), S('Fishtail tips', 'Chopper Warehouse set for 1-3/4 in mufflers: 7-1/8 in long, 5-5/8 in tall, 1-3/4 in inlet', '1', ['CWFISH']), S('Note', '1.5 in pipe needs 1-3/4 in mufflers or adapters', 'e')]],
      shot: ['Shotgun exhaust (stacked, right side)', [S('Built from', 'TC Bros builder kit, 1.5 in (custom bent)', '1', ['TCEXH']), S('Layout', 'Both pipes run low on the right, stacked', 'e')]],
    }[cfg.exhaust];
    return { name: m[0], fn: 'Two head pipes from the stock exhaust ports.', specs: m[1] };
  }
  if (id === 'fWheel') return cfg.wheel === '21' ? { name: 'Front wheel 21 in spool & tire', fn: 'Narrow 21 in spool wheel, the classic chopper front.', specs: [
      S('Wheel', 'Moto Iron 40-spoke 21 x 2.15 spool, TC Bros 115-0028', 'v', ['MIWHL', 'MIWHL2']),
      S('Hub', 'CNC billet aluminium, width 3.268 in; 3/4 in ID sealed bearings (52 mm OD x 21 mm, H-D 9267)', '1', ['MIWHL']),
      S('Brake', 'Spool: no brake mount. Plan a brake (Straton has a brake stay)', '1', ['MIWHL', 'LBSTR18']),
      S('Tire', 'Avon Speedmaster MKII 3.00-21 57S, tube type', 'v', ['AVON', 'AVON2']),
      S('Tire diameter drawn', 'About 26.9 in', 'e') ] }
    : { name: 'Front wheel 19 in & tire', fn: 'Stock XS650 front size.', specs: [
      S('Tire size (stock)', '3.50H19 4PR', 'v', ['SM', 'MD']), S('Rim (stock)', '1.85 x 19 in', '1', ['SM']),
      S('Bearings (stock)', '6303RS x 2', '1', ['SM']),
      S('With springer', 'Stock XS650 wheel does not fit the Moto Iron springer; use an H-D pattern 19 in', '1', ['TCSPR']),
      S('Tire diameter drawn', 'About 26.4 in', 'e') ] };
  return null;
}
