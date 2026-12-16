import { IMG, SERVICE_IMG } from "./images";

export type Service = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  includes: string[];
  signs: string[];
  faqs: [string, string][];
  seoDescription?: string; // overrides the generated meta description
  metaTitle?: string; // overrides "{name} in Dubai" in the page <title> (the layout adds the brand)
  alsoCalled?: string[]; // other names people search for, listed as the Service's alternateName
  badges?: string[]; // short selling points shown in the page hero
  icon: "droplets" | "waves" | "flame" | "wrench" | "clock" | "siren" | "shower" | "toilet" | "spray";
  photo: string;
  image: string;
  imageAlt: string;
};

const BASE: Omit<Service, "image" | "imageAlt">[] = [
  {
    slug: "emergency-plumber",
    name: "Emergency Plumber",
    short: "Burst pipes, overflows and major leaks fixed fast, 8 AM to 8 PM every day.",
    intro: "A burst pipe or overflowing toilet can’t wait. Our emergency plumbers across Dubai are on call from 8 AM to 8 PM, seven days a week, to stop the damage and restore your water.",
    includes: ["Burst pipe repair", "Overflowing toilets and tanks", "Major leak isolation", "No-water diagnosis", "Emergency drain clearing"],
    signs: ["Water gushing from a pipe or ceiling", "Sewage backing up", "No water supply to the whole unit"],
    faqs: [
      ["How fast can you arrive?", "Call or WhatsApp and we’ll confirm an arrival time straight away."],
      ["What should I do before the plumber arrives?", "Switch off the main water valve and the water heater, and move valuables away from the water."],
      ["What counts as a plumbing emergency?", "Burst or leaking pipes you cannot stop, an overflowing toilet, sewage backing up, no water at all, or a water heater leaking onto a ceiling or floor. If in doubt, call or WhatsApp us and describe it."],
      ["Do you fix a leaking or failed water heater as an emergency?", "Yes. Switch the heater off at the isolator and close its valve, then call us. We can usually repair it or fit a replacement, and our water heater pages explain both."],
      ["What if the emergency happens outside your opening hours?", "We work from 8 AM to 8 PM, seven days a week. If a leak starts outside those hours, close the main water valve, switch off the water heater, move valuables away from the water and message us on WhatsApp, and we will reply when we open. If anyone is at risk, contact the emergency services."],
      ["Can you help if there is no water in my home?", "Yes. We check the main valve, the pipework, the pump and the tank to find why the water has stopped, and tell you what is needed before we start the repair."],
      ["Will you fix the problem on the first visit?", "Our plumbers first stop the water and make the area safe. Most leaks and blockages can be fixed straight away; if a part is not available, we make things safe and return with the right fitting as soon as we can."],
    ],
    seoDescription: "Emergency plumber in Dubai for burst pipes, overflowing toilets, sewage backups, major leaks and failed water heaters. Call or WhatsApp +971 52 827 7836.",
    icon: "siren",
    photo: "hero",
  },
  {
    slug: "hourly-plumber",
    name: "Hourly Plumber",
    short: "Book a plumber for 1–3 hours and fix several jobs in one visit.",
    intro: "Have a list of small plumbing jobs? Book a plumber by the hour and get them all done in one visit.",
    includes: ["Tap and mixer fixes", "Flush tank adjustments", "Minor leak repairs", "Fitting replacements", "General plumbing checks"],
    signs: ["Several small issues at once", "Moving in or out of a rental", "Pre-handover snagging jobs"],
    faqs: [
      ["How does hourly booking work?", "Choose a time slot and our plumber works through your list. You pay for the time used plus any spare parts."],
      ["Are spare parts charged separately?", "Yes, at market rates, and we confirm the price before fitting anything."],
      ["How much is a plumber per hour in Dubai?", "You pay for the time used plus any spare parts. We confirm how the time is charged when you book, before a plumber is sent, so there are no surprises."],
    ],
    icon: "clock",
    photo: "kitchen",
  },
  {
    slug: "drain-blockage-removal",
    name: "Drain Blockage Removal",
    short: "Wash basin, bathroom and balcony drains cleared properly.",
    intro: "Slow or blocked drains get worse with time. We clear wash basins, bathroom floor drains and balcony drains with professional tools.",
    includes: ["Wash basin blockage removal", "Bathroom floor drain clearing", "Balcony drain clearing", "Kitchen sink blockage removal", "Odour source check"],
    signs: ["Water draining slowly", "Gurgling pipes", "Bad smells from drains", "Standing water in the shower"],
    faqs: [
      ["How is professional drain cleaning different from DIY?", "Professionals use proper tools that remove the blockage rather than pushing it deeper or damaging pipes with chemicals."],
      ["What can I try at home first?", "A plunger or hot water can help with light clogs. If water still won’t drain, book a plumber."],
    ],
    icon: "wrench",
    photo: "drain",
  },
  {
    slug: "leakage-repair",
    name: "Leakage Repair",
    short: "Taps, wash basins, showers and geyser pipes — leaks fixed for good.",
    intro: "Small leaks waste water and damage walls and ceilings. We repair tap, wash basin, shower, hose and geyser pipe leaks quickly and neatly.",
    includes: ["Tap leakage repair", "Wash basin leakage repair", "Shower leakage repair", "Geyser pipe leakage repair", "Jet spray and hand shower hose replacement"],
    signs: ["Constant dripping", "Damp patches or peeling paint", "Unexpectedly high water bills"],
    faqs: [
      ["Do you supply spare parts?", "Yes, at market rates, or we can fit parts you’ve already bought."],
      ["What if the leak comes back?", "Contact us soon after the visit and we’ll come back to put it right."],
      ["How do I know if a tap or pipe is leaking?", "Look for dripping, damp patches, peeling paint, stains under sinks or a water bill that has gone up for no reason. If the meter keeps moving with every tap off, water is escaping somewhere."],
      ["Can you repair a leaking geyser pipe?", "Yes. We repair leaking connections, hoses and valves on water heaters. If the tank itself is leaking, replacing the heater is usually the better option."],
      ["What is the difference between leakage repair and leak detection?", "Leakage repair fixes a leak you can see, such as a dripping tap or a leaking hose. Leak detection finds a hidden leak behind walls or under floors, and is covered on our leak detection page."],
      ["How long does a leak repair take?", "Many tap, hose and connection leaks can be fixed in one visit. If a part has to be ordered, your plumber tells you before leaving."],
    ],
    seoDescription: "Leakage repair in Dubai: dripping taps, leaking wash basins, showers, hoses and geyser pipes fixed and pressure-tested. Call or WhatsApp +971 52 827 7836.",
    icon: "droplets",
    photo: "bathroom",
  },
  {
    slug: "leak-detection",
    name: "Leak Detection",
    short: "Find hidden leaks behind walls and floors without breaking things.",
    intro: "Hidden leaks cause the costliest damage. Using non-invasive methods, we pinpoint where water is escaping so only the necessary area is repaired.",
    includes: ["Hidden pipe leak location", "Wall and ceiling damp checks", "Pressure testing", "Repair recommendations"],
    signs: ["Damp walls with no visible pipe", "Water meter running with taps off", "Mould or musty smell"],
    faqs: [["Will you have to break walls?", "We locate the leak first so any opening is small and targeted."]],
    icon: "waves",
    photo: "bathroom",
  },
  {
    slug: "tap-mixer-repair-installation",
    name: "Tap & Mixer Repair / Installation",
    metaTitle: "Tap & Mixer Repair & Installation in Dubai",
    short: "Repair or replace kitchen and bathroom taps and mixers.",
    intro: "From dripping taps to complete mixer replacements, our plumbers fit and repair taps in kitchens, bathrooms and utility areas.",
    includes: ["Tap and mixer repair", "New tap installation", "Cartridge and washer replacement", "Basin and sink mixer fitting"],
    signs: ["Dripping or stiff tap", "Low pressure from one tap", "Loose or wobbly mixer"],
    seoDescription: "Tap and mixer repair and installation in Dubai: dripping taps, stiff mixers, cartridge and washer replacement, new basin and sink mixers. Call +971 52 827 7836.",
    faqs: [
      ["Can you fit a tap I bought myself?", "Yes — we install customer-supplied taps and mixers."],
      ["Why does my mixer tap keep dripping?", "A dripping mixer usually has a worn cartridge, washer or O-ring. Our plumber replaces the worn part, or the whole mixer if the body is damaged, and tests it before leaving."],
      ["Should I repair or replace a leaking tap?", "If the leak comes from a washer, cartridge or seal, a repair is usually enough. If the body is cracked or badly corroded, or spare parts aren't available for that model, replacing the tap is the better option. We tell you which before starting."],
    ],
    icon: "droplets",
    photo: "kitchen",
  },
  {
    slug: "shower-installation",
    name: "Shower Head Installation",
    short: "Round, rectangular and hand shower fitting and replacement.",
    intro: "Upgrade your bathroom with a new shower head or hand shower. We fit and seal it correctly so it doesn’t leak.",
    includes: ["Round shower head installation", "Rectangular shower head installation", "Shower handset (hand shower) replacement", "Shower hose and holder replacement", "Shower mixer check"],
    signs: ["Weak or uneven spray", "Limescale-blocked shower head", "Leaking shower hose"],
    metaTitle: "Shower Head & Handset Replacement in Dubai",
    seoDescription: "Shower head, hand shower and handset replacement and installation in Dubai. Hoses and holders fitted, sealed and tested. Call +971 52 827 7836.",
    alsoCalled: ["Shower head replacement", "Shower handset replacement", "Hand shower installation"],
    faqs: [
      ["How long does installation take?", "Most shower head installations take well under an hour."],
      ["Can you replace a shower handset or shower head?", "Yes. We replace shower heads, hand showers, hoses and holders, check the thread and the seal, and test the shower hot and cold before we leave."],
      ["Can you fit a shower head I bought myself?", "Yes. We install customer-supplied shower heads and hand showers. Check the thread size of your shower arm or hose before buying."],
    ],
    icon: "shower",
    photo: "bathroom",
  },
  {
    slug: "toilet-repair",
    name: "Toilet Repair & Installation",
    short: "Flush tank repair, toilet seats and clogged toilets.",
    intro: "A faulty flush or a clogged toilet is a daily headache. We repair flush tanks, replace seats and clear blockages.",
    includes: ["Flush tank repair", "Toilet seat repair and replacement", "Clogged toilet clearing", "Fill valve replacement", "Toilet installation"],
    signs: ["Constantly running cistern", "Weak flush", "Toilet keeps overflowing"],
    faqs: [["My toilet is clogged — what should I do?", "Stop flushing and try a plunger. If it doesn’t clear, call us before it overflows."]],
    icon: "toilet",
    photo: "drain",
  },
  {
    slug: "jet-spray-installation",
    name: "Jet Spray (Shattaf) Installation",
    short: "Install, repair or replace jet sprays and hoses.",
    intro: "We install and repair jet sprays (shattaf) and replace worn hoses and valves so they work smoothly and don’t leak.",
    includes: ["Jet spray installation", "Jet spray repair or replacement", "Hose replacement", "Angle valve replacement"],
    signs: ["Leaking hose", "Spray won’t shut off", "Cracked head"],
    faqs: [["Can you supply the jet spray?", "Yes, plastic and brass options are available; installation is charged separately."]],
    icon: "spray",
    photo: "heater",
  },
  {
    slug: "water-heater-installation",
    name: "Water Heater Installation & Replacement",
    short: "New and replacement water heaters (geysers) fitted the same day, all brands including Ariston.",
    intro: "Moving in, upgrading or replacing a geyser that has given up? Our plumbers install and replace electric storage water heaters (also called geysers, boilers or hot water tanks) across Dubai, often on the same day you call. We fit all brands, including Ariston, remove the old unit and test everything before we leave.",
    metaTitle: "Water Heater & Geyser Replacement in Dubai | Installation",
    seoDescription: "Water heater, geyser and boiler installation and replacement in Dubai, including emergency hot water tank replacement. All brands. Call +971 52 827 7836.",
    alsoCalled: ["Geyser installation", "Geyser replacement", "Boiler installation", "Hot water tank replacement", "Emergency water heater replacement"],
    badges: ["Same-day installation", "All brands incl. Ariston", "Old unit removed", "Leak-tested before we leave"],
    includes: [
      "Wall mounting on a secure bracket",
      "New flexible hoses and connections",
      "Isolation and pressure relief valves checked or replaced",
      "Connection to your existing electrical isolator",
      "Leak test and hot-water test",
      "Old water heater removal",
    ],
    signs: [
      "Your old geyser is leaking, rusting or no longer heating",
      "You are moving into a home without a working heater",
      "You want a larger tank for a bigger family",
      "You want a different size or brand of heater",
    ],
    faqs: [
      ["How long does water heater installation take?", "Most installations take one to two hours, including removing the old unit and testing the new one."],
      ["Do you install the same day?", "In most areas, yes. Call or WhatsApp in the morning and we will usually fit your heater the same day."],
      ["Which brands do you install?", "All brands, including Ariston. If you have already bought a heater, we will install it."],
      ["Can you supply the water heater?", "Yes. Tell us the size and type you want and we will confirm the price of the unit before we bring it."],
      ["Do you remove and dispose of the old geyser?", "Yes. When we replace a heater we disconnect and take away the old unit."],
      ["Can you replace a water heater in an emergency?", "Yes. If your geyser has failed or is leaking badly, call or WhatsApp us between 8 AM and 8 PM and we will arrange the earliest available visit to replace it."],
      ["Is a water heater the same as a boiler or geyser?", "In most Dubai homes, yes. \"Boiler\", \"geyser\" and \"hot water tank\" usually mean the electric water heater in the bathroom or kitchen, and we install and replace all of them. If you are not sure what type you have, send us a photo on WhatsApp."],
      ["How do I know whether to replace or repair my water heater?", "If the tank itself is leaking or rusted, replacement is usually the better choice. Element, thermostat and valve faults can normally be repaired, and our water heater service team can check it first."],
      ["How much does water heater replacement cost in Dubai?", "The price depends on the size, type and brand of the new heater and the work involved. We confirm the price of the unit before we bring it, and your plumber confirms the labour before starting. There is an AED 100 visit charge, adjusted in your final bill when you go ahead."],
      ["What is the difference between water heater installation and replacement?", "Installation fits a heater where there is none, for example in a new home. Replacement removes your old heater and fits a new one in its place, including new hoses and valves where needed."],
      ["Which size water heater should I choose?", "It depends on how many people use hot water. As a rough guide, 30 to 50 litres suits one or two people, 50 to 80 litres suits three or four, and 80 to 100 litres suits larger households. Tell us when you book and we will advise."],
      ["Is it safe to change a water heater myself?", "It is not a good DIY job. A water heater has to be mounted securely and connected correctly to the water supply, the safety valves and the electrical isolator. Our plumber fits it and leak-tests it."],
      ["Is there a visit charge?", "There is an AED 100 visit charge, which is adjusted in your final bill when you go ahead with the work."],
      ["Can you replace a water heater above a false ceiling?", "Yes. We need the ceiling access panel to be large enough to lift the old tank out and the new one in. Send us a photo of the panel and the heater on WhatsApp and we will tell you before the visit if anything needs to change."],
      ["Can I change to a bigger water heater?", "Usually, yes, as long as there is room for the larger tank, the wall or ceiling bracket can take the extra weight and the electrical supply is suitable. We check all three before fitting it."],
    ],
    icon: "flame",
    photo: "heater",
  },
  {
    slug: "water-heater-service",
    name: "Water Heater Repair & Service",
    short: "No hot water or a leaking geyser? Same-day water heater repair, servicing and emergency call-outs across Dubai.",
    intro: "No hot water, a leaking geyser or a heater that trips the breaker? We send a plumber the same day to make it safe, service the heater and get your hot water back, or replace it on the spot if the tank has failed. All brands, including Ariston.",
    metaTitle: "Water Heater Repair & Service in Dubai",
    seoDescription: "Water heater repair and service in Dubai: no hot water, leaks, tripping geysers, Ariston servicing and emergency call-outs. Call +971 52 827 7836.",
    alsoCalled: ["Geyser repair", "Boiler repair", "Ariston water heater service", "Emergency water heater call-out"],
    badges: ["Same-day call-outs", "All brands incl. Ariston", "Tested before we leave"],
    includes: [
      "Emergency call-out for leaking or failed heaters",
      "No hot water diagnosis",
      "Heating element replacement",
      "Thermostat replacement",
      "Pressure relief valve replacement",
      "Leaking pipe and connection fixes",
      "Descaling and servicing",
    ],
    signs: ["Water not heating or heating slowly", "Leak around the tank or pipes", "Heater tripping the breaker", "Strange noises from the heater"],
    faqs: [
      ["Do you offer emergency water heater call-outs?", "Yes. If your geyser is leaking badly or has stopped heating, call or WhatsApp us between 8 AM and 8 PM and we will send the earliest available plumber. Switch the heater off at the isolator and close its valve while you wait."],
      ["Do you service Ariston water heaters?", "Yes. We service Ariston water heaters and all other brands, including element, thermostat and valve replacement."],
      ["Should I fix my water heater or replace it?", "If the tank itself is leaking or rusted, replacing it is usually better, and we can do that in the same visit. Element, thermostat and valve faults are normally worth fixing."],
      ["Why is my water heater not heating?", "Common causes are a failed heating element, a faulty thermostat, a tripped breaker or a heavily scaled tank. Our plumber tests each of these to find the fault before recommending a repair."],
      ["Why is my water heater leaking?", "Leaks often come from worn hoses, loose connections or a dripping pressure relief valve, which can be repaired. A leak from the tank body usually means the tank has corroded and the heater needs replacing."],
      ["How much does water heater repair cost in Dubai?", "It depends on the fault and the part needed. Your plumber confirms the labour and any parts before starting. There is an AED 100 visit charge, adjusted in your final bill when you go ahead."],
      ["How long does a water heater repair take?", "Many element, thermostat and valve repairs can be done in one visit. If a part has to be ordered, your plumber tells you before leaving."],
      ["Is there a visit charge?", "There is an AED 100 visit charge, which is adjusted in your final bill when you go ahead with the repair."],
    ],
    icon: "flame",
    photo: "heater",
  },
  {
    slug: "water-pump-repair",
    name: "Water Pump Repair",
    short: "Booster and transfer pumps repaired or replaced when the water pressure drops.",
    intro: "In most Dubai villas a pump moves water from the tank to the taps, so when it fails the pressure drops or the water stops. Our plumbers repair and replace booster and transfer pumps, and check the pressure switch, valves and pipework around them.",
    includes: ["Water pump fault diagnosis", "Booster pump repair and replacement", "Transfer pump repair and replacement", "Pressure switch and pressure tank checks", "Leaking pump connections and valves", "New pump installation"],
    signs: ["Low or no water pressure", "Pump running non-stop or switching on and off", "Pump humming but not pumping", "Water leaking around the pump"],
    faqs: [
      ["Why does my water pump keep switching on and off?", "This is often caused by a faulty pressure switch, a pressure tank that has lost its air charge, or a leak somewhere in the system. Our plumber checks each of these to find the cause."],
      ["Should I repair or replace my water pump?", "Many faults, such as a failed switch or capacitor, or a leaking seal, can be repaired. If the motor itself has failed or the pump is old and corroded, replacing it is usually the better option. We tell you which before any work starts."],
      ["Can you install a pump I have already bought?", "Yes. We can fit a customer-supplied pump and connect it to your existing pipework, or advise on a suitable replacement."],
    ],
    seoDescription: "Water pump repair in Dubai: low pressure, a pump that cycles on and off or won't start. Booster and transfer pumps repaired or replaced. Call +971 52 827 7836.",
    icon: "waves",
    photo: "sumpPump",
  },
  {
    slug: "quick-fix-plumber",
    name: "30-Minute Quick Fix Plumber",
    short: "A short visit for one small job — a drip, a loose fitting, a quick check.",
    intro: "Only one small thing needs fixing? Book a short 30-minute visit and get a plumber to sort it without paying for a long session.",
    includes: ["Tap washer or cartridge swap", "Loose fitting tightening", "Flush tank adjustment", "Quick leak check", "Hose or valve replacement"],
    signs: ["A single dripping tap", "A running toilet cistern", "A loose or wobbly fitting"],
    faqs: [
      ["What can be done in 30 minutes?", "Simple repairs such as a tap washer, a loose connection, a flush tank adjustment or a quick leak check."],
      ["What if the job needs longer?", "Your plumber will tell you and you can extend the visit or switch to an hourly booking."],
    ],
    icon: "clock",
    photo: "kitchen",
  },
  {
    slug: "buy-jet-spray",
    name: "Buy a Jet Spray (Shattaf)",
    short: "Plastic and brass jet sprays supplied and ready to fit.",
    metaTitle: "Buy Jet Spray (Shattaf) in Dubai: Plastic & Brass",
    seoDescription: "Buy a jet spray (shattaf) in Dubai: plastic and brass jet sprays, hoses and holders, supplied and fitted by our plumber in one visit. Call +971 52 827 7836.",
    alsoCalled: ["Jet spray", "Shattaf", "Bidet sprayer", "Muslim shower"],
    intro: "Need a new jet spray? We can supply plastic or brass jet sprays, and our plumber can fit it during the same visit.",
    includes: ["Plastic jet sprays", "Brass jet sprays", "Hose and holder sets", "Optional installation"],
    signs: ["Your old jet spray is cracked or leaking", "The trigger sticks", "You want a more durable brass model"],
    faqs: [
      ["Is installation included?", "Installation is charged separately. Add it when you book and the plumber will fit it on the visit."],
      ["Plastic or brass?", "Brass lasts longer and handles heavy use better; plastic is the budget option."],
    ],
    icon: "spray",
    photo: "heater",
  },
];

export const SERVICES: Service[] = BASE.map((s) => {
  const m = IMG[SERVICE_IMG[s.slug].main];
  return { ...s, image: m.src, imageAlt: m.alt };
});

export const AREAS = [
  "Dubai Marina", "Jumeirah Village Circle", "Downtown Dubai", "Business Bay", "Palm Jumeirah",
  "Emirates Hills", "Arabian Ranches", "Jumeirah", "Al Barsha", "Dubai Hills Estate",
  "Jumeirah Lake Towers", "Mirdif",
].map((name) => ({ name, slug: name.toLowerCase().replace(/ /g, "-") }));

// Short names people search for, used in area page titles.
export const AREA_ALIAS: Record<string, string> = {
  "jumeirah-village-circle": "JVC",
  "jumeirah-lake-towers": "JLT",
};

export const FAQS: [string, string][] = [
  ["What plumbing services do you offer?", "Emergency plumbing, hourly plumbing, drain blockage removal, leakage repair, leak detection, tap and mixer work, shower and toilet repairs, jet spray fitting, water heater installation and service, and water pump repair."],
  ["What are your opening hours?", "We work from 8 AM to 8 PM, seven days a week, including emergencies. Call or WhatsApp us in that time for any job anywhere in Dubai."],
  ["Is there a plumber near me in Dubai?", "Yes. Our plumbers cover all major Dubai communities from 8 AM to 8 PM, seven days a week. Call or WhatsApp us with your area and the problem, and we confirm when a plumber can reach you."],
  ["Is there an emergency plumber in Dubai?", "Yes. Our emergency plumbers take calls and WhatsApp messages from 8 AM to 8 PM, seven days a week, for burst pipes, overflowing toilets, sewage backups, major leaks and failed water heaters. Tell us your area and the problem and we confirm when a plumber can reach you."],
  ["Do you offer affordable plumbing in Dubai?", "We keep pricing clear: labour and spare parts are explained before work begins. For small jobs, a 30-minute quick fix or an hourly booking means you pay for the time you need instead of a full visit."],
  ["How is pricing worked out?", "We quote before work begins. Labour and spare parts are explained separately, so there are no surprises."],
  ["Do I pay for spare parts separately?", "Yes. Parts are charged at market rates and we confirm the cost with you before we fit anything."],
  ["Is there a visit or inspection charge?", "If you decide not to go ahead after the plumber has inspected the problem, a call-out charge may apply. We tell you this when you book."],
  ["Are your plumbers verified?", "Every plumber is background-checked and trained before joining our team."],
  ["How fast can a plumber arrive?", "For emergencies we aim to be with you as quickly as possible. For standard jobs you choose an arrival window that suits you."],
  ["Can I book the same plumber again?", "Yes. Mention the plumber’s name when you book and we’ll try to send them again."],
  ["Can I reschedule or cancel a booking?", "Yes — message us ahead of your slot and we’ll move it."],
  ["What if I have a problem with the work?", "Contact us as soon as possible after the visit and we’ll make it right."],
  ["Which areas of Dubai do you cover?", "All major communities, including Dubai Marina, JVC, Downtown, Business Bay, Palm Jumeirah and Emirates Hills."],
  ["How do I book?", "Tap Book Now to WhatsApp us, call us, or use the form on our contact page."],
  ["What counts as a plumbing emergency?", "Burst pipes, overflowing toilets, sewage backing up, no water at all, or any leak you can’t stop. If in doubt, call us."],
  ["What should I do while I wait for the plumber?", "Close the main water valve, switch off the water heater, move valuables away and take photos of any damage."],
  ["My toilet is clogged — what should I do?", "Stop flushing, try a plunger and don’t add chemicals. If it doesn’t clear, call us before it overflows."],
  ["How is professional drain cleaning different from DIY?", "Professionals use proper tools that remove the blockage instead of pushing it deeper, and avoid harsh chemicals that can damage pipes."],
  ["Can you fit fittings I bought myself?", "Yes. We install customer-supplied taps, mixers, shower heads and jet sprays."],
  ["Can I pay by card or cash?", "Yes — we’ll confirm accepted payment methods when you book."],
  ["Do you work in villas, apartments and offices?", "Yes. We work in villas, apartments, offices and shops across Dubai."],
];
