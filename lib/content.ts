export const STEPS: [string, string][] = [
  ["Tell us the problem", "Call, WhatsApp or book online. Describe what’s wrong and send a photo if you can."],
  ["We confirm a slot and price", "We agree an arrival window and explain how labour and parts are charged before anyone is sent."],
  ["Plumber arrives and diagnoses", "Your plumber inspects the issue, explains the cause in plain language and confirms the fix."],
  ["Fixed, tested and cleaned up", "The repair is done, tested for leaks and the work area is left clean."],
];

export const WHY: [string, string][] = [
  ["Background-checked plumbers", "Every plumber is vetted, trained and experienced before they enter your home."],
  ["Upfront, transparent pricing", "Labour and spare parts are explained before work starts, so the final bill is no surprise."],
  ["On time, every day", "We offer set arrival windows, and emergency call-outs are available from 8 AM to 8 PM, seven days a week."],
  ["Work you can rely on", "We test every repair before leaving, and if the problem returns we come back to fix it."],
  ["Clean and respectful", "We protect floors, tidy up afterwards and treat your home as our own."],
  ["Fair market-rate parts", "Genuine spare parts at market rates, or we fit parts you have already bought."],
];

export type ServiceExtra = {
  details: string[];
  tips: string[];
  sections?: { heading: string; body?: string; items?: string[] }[];
  table?: { heading: string; intro?: string; cols: [string, string]; rows: [string, string][]; note?: string };
  pricing?: string; // replaces the generic "How pricing works" text
  crosslink?: { before: string; slug: string; label: string; after: string }; // sentence linking to a related service
};

const WATER_HEATER_PRICING =
  "There is an AED 100 visit charge, which is adjusted in your final bill when you go ahead with the work. After checking the job, your plumber confirms the labour and any parts before starting, so you know the total up front. Parts are charged at market rates, and we can fit a heater or parts you have already bought.";

export const SERVICE_EXTRA: Record<string, ServiceExtra> = {
  "water-heater-installation": {
    details: [
      "A new water heater needs to be fitted properly to be safe and last. We mount it securely, fit new hoses and valves where needed, connect it to your existing electrical supply and run it until the water is hot, checking every joint for leaks.",
      "For replacements, we drain and disconnect the old geyser, check the pipework and valves it was connected to, and take the old unit away when the new one is working.",
    ],
    crosslink: {
      before: "Not sure the heater needs replacing? Our ",
      slug: "water-heater-service",
      label: "water heater repair and service",
      after: " team can check it first, since element, thermostat and valve faults can often be repaired.",
    },
    sections: [
      {
        heading: "Water heaters we install",
        items: [
          "Electric storage water heaters (geysers) from 30 to 100 litres",
          "Vertical and horizontal wall-mounted units",
          "All brands, including Ariston",
        ],
      },
      {
        heading: "Water heater, geyser and boiler replacement in Dubai",
        body: "If your geyser is leaking from the tank, rusting or no longer heating, replacing it is usually the better option. We remove the old unit, fit the new one in the same visit and make sure the valves and connections are in good condition, so you are not left without hot water.",
      },
      {
        heading: "Geyser installation in a home with no heater",
        body: "Some new or refurbished homes have the pipework for a geyser but no heater fitted. Before installing, our plumber checks that the wall or ceiling can take the weight of a full tank, that there is a working electrical isolator nearby and that the pressure relief valve can drain safely. If anything is missing, we tell you what is needed before we start.",
      },
      {
        heading: "Boiler installation service: what \"boiler\" means in Dubai",
        body: "In Dubai, \"boiler\" usually means the electric water heater (geyser) that supplies hot water to a bathroom or kitchen, not a gas central-heating boiler. When you book a boiler installation, we fit an electric storage water heater, connect it to the hot and cold supply and the electrical isolator, and test it before we leave.",
      },
      {
        heading: "Storage geysers and tankless (instant) water heaters",
        body: "Most Dubai homes use a storage geyser, which keeps a tank of water hot and suits showers and baths. A tankless or instant water heater heats water only as it flows, so it takes up less space, but it needs a suitable electrical supply and can struggle to supply more than one outlet at a time. If you are considering an instant heater, ask us when you book and we will tell you whether it suits your bathroom or kitchen.",
      },
      {
        heading: "Emergency water heater and hot water tank replacement",
        body: "A failed or leaking water heater or hot water tank can leave you without hot water and risk water damage. Call or WhatsApp us between 8 AM and 8 PM, tell us the heater type and size if you know it, and we will arrange the earliest available visit to replace it. Switch the heater off at the isolator and close the isolation valve while you wait.",
      },
      {
        heading: "Signs it is time to replace your water heater",
        items: [
          "Water leaking from the tank itself, not from a hose or valve",
          "Rust-coloured hot water or rust on the tank body",
          "Rumbling or popping from heavy scale inside the tank",
          "The same heater keeps needing repairs",
          "The tank is too small for the people now living in the home",
        ],
      },
      {
        heading: "Hot water tank replacement in apartments",
        body: "In many Dubai apartments the water heater sits above a false ceiling or inside a bathroom cupboard. Before we bring a new unit we check the space, the access panel and the bracket, because a larger tank may not fit where the old one was. If the heater is above a ceiling, we make sure the access panel is big enough to lift the tank out and the new one in without damaging the ceiling.",
      },
      {
        heading: "How a water heater change or replacement works",
        items: [
          "Power switched off at the isolator and the water supply closed",
          "Old geyser drained, disconnected and removed",
          "New water heater mounted on a secure bracket",
          "New hoses, valves and connections fitted",
          "Heater filled, leak-tested and checked for hot water",
          "Old unit taken away and the area left clean",
        ],
      },
      {
        heading: "Water heater replacement and installation cost in Dubai",
        body: "The cost depends on the size and brand of the heater, whether you supply it or we do, and the work needed to remove the old unit and refit pipes and valves. We confirm the price of the unit before we bring it, and your plumber confirms the labour before starting. There is an AED 100 visit charge, adjusted in your final bill when you go ahead.",
      },
    ],
    table: {
      heading: "Which size water heater do I need?",
      intro: "A rough guide for one bathroom. We can advise on the right size when you book.",
      cols: ["Household", "Suggested tank size"],
      rows: [
        ["1–2 people or a studio", "30–50 litres"],
        ["3–4 people or a 2-bedroom apartment", "50–80 litres"],
        ["5 or more people, or a villa bathroom", "80–100 litres"],
      ],
    },
    tips: [
      "Switch off the old heater and close its isolation valve before the plumber arrives.",
      "Measure the space if you are changing to a larger tank.",
      "Keep the pressure relief valve outlet clear and connected to a drain.",
      "Have the tank descaled every year or two to keep it efficient.",
    ],
    pricing: WATER_HEATER_PRICING,
  },
  "water-heater-service": {
    details: [
      "Water heaters work hard in Dubai homes, and hard water scales the element and tank. Common faults include no hot water, slow heating, leaks from pipe connections and noisy operation.",
      "We diagnose the fault, replace elements, thermostats and valves, and repair leaking connections. Every repair is checked for leaks and correct operation before we leave.",
    ],
    crosslink: {
      before: "If the tank itself is leaking or rusted, see our ",
      slug: "water-heater-installation",
      label: "water heater installation and replacement",
      after: " service. We fit a new geyser, usually in the same visit.",
    },
    sections: [
      {
        heading: "Water heater repair in Dubai",
        body: "Most water heater faults can be repaired without replacing the whole unit. We test the heating element, thermostat, safety valve and connections, explain what has failed and fix it. If the tank itself has corroded, we tell you and can fit a replacement in the same visit.",
      },
      {
        heading: "Common water heater problems we fix",
        items: [
          "No hot water, or only lukewarm water",
          "Water takes too long to heat",
          "Heater trips the breaker",
          "Leaks from the tank, pipes or valve",
          "Dripping pressure relief valve",
          "Rumbling or popping noises from scale",
        ],
      },
      {
        heading: "Ariston water heater service",
        body: "Ariston is one of the most common water heater brands in Dubai. We service Ariston water heaters, including element and thermostat replacement, safety valve replacement, leak repair and descaling.",
      },
      {
        heading: "Emergency water heater call-outs",
        body: "A geyser that is leaking onto a ceiling or has stopped heating cannot wait. Call or WhatsApp us, and we send the earliest available plumber to isolate the heater, stop the leak and find the cause. If the tank has failed, we can usually fit a replacement in the same visit.",
      },
    ],
    tips: ["Switch the heater off if you notice a leak.", "Don’t ignore a dripping pressure relief valve.", "Have scaling checked if hot water has become slow or noisy.", "Make sure the isolation valve above the heater works."],
    pricing: WATER_HEATER_PRICING,
  },
  "water-pump-repair": {
    details: [
      "Villas and many low-rise buildings in Dubai store water in a tank and use a pump to push it to the taps. When the pump, its pressure switch or the pipework around it fails, the result is weak showers, taps that sputter or no water at all.",
      "Our plumber checks the pump, the pressure switch, any pressure tank, the valves and the connections before deciding on a repair. If the pump needs replacing, we fit the new one, connect it and run the system until the pressure is steady and every joint is dry.",
    ],
    sections: [
      {
        heading: "Common water pump problems",
        items: [
          "Pump runs but there is little or no water: often an air lock, a closed valve or a blocked inlet",
          "Pump switches on and off rapidly: usually the pressure switch or a pressure tank that has lost its air charge",
          "Pump hums but doesn't start: often a failed capacitor or a seized motor",
          "Water around the pump: a leaking seal, union or valve",
          "Pump runs non-stop: a leak somewhere in the system or a faulty pressure switch",
        ],
      },
      {
        heading: "Low pressure is not always the pump",
        body: "Sediment from a dirty water tank, scaled-up aerators and shower heads, or a partly closed valve can all look like a pump problem. We check these too, so you don't pay for a new pump you didn't need.",
      },
    ],
    tips: [
      "If the pump is running dry or overheating, switch it off at the isolator.",
      "Note when the problem happens: all taps, upstairs only, or only when two taps are open.",
      "Check that the tank has water in it before booking.",
      "Keep the area around the pump dry and clear so the plumber can reach it.",
    ],
  },
  "quick-fix-plumber": {
    details: [
      "Not every plumbing problem needs a long visit. A dripping tap, a loose connection or a cistern that won’t stop running can often be sorted in half an hour.",
      "A short visit keeps things simple: your plumber arrives, finds the cause, fixes it and tests it. If something bigger turns up, you’ll be told straight away and can choose how to proceed.",
    ],
    tips: ["Describe the problem when you book so we bring the right parts.", "Send a photo of the fault if you can.", "Make sure the plumber can reach the area.", "Group two or three small jobs into an hourly booking instead."],
  },
  "buy-jet-spray": {
    details: [
      "A jet spray is a small purchase, but a good one saves repeated repairs. Plastic models are light and affordable, while brass models stand up better to daily use and hard water.",
      "We can supply the jet spray and fit it during the same visit, so you aren’t left hunting for the right size or connector.",
    ],
    tips: ["Choose brass if you want it to last.", "Replace the hose and angle valve together if they’re old.", "Keep the angle valve closed when the spray isn’t in use.", "Ask about installation when you order."],
  },
  "emergency-plumber": {
    sections: [
      {
        heading: "Plumbing emergencies we attend in Dubai",
        items: [
          "Burst or leaking pipes",
          "Overflowing toilets and tanks",
          "Sewage or drain backups",
          "No water to the whole home",
          "Leaking or failed water heaters",
          "Water coming through a ceiling",
        ],
      },
      {
        heading: "What to do while you wait for the plumber",
        items: [
          "Close the main water valve or the isolation valve nearest the leak",
          "Switch off the water heater at its isolator",
          "Keep electricity away from wet areas, and only switch off power if it is safe to do so",
          "Move rugs, furniture and valuables away from the water",
          "Take photos of the damage for your landlord or insurer",
        ],
      },
      {
        heading: "Emergency plumber for apartments and villas",
        body: "In an apartment tower, one uncontrolled leak can reach the units below, so stopping the water quickly matters. In a villa, a failed pump, tank or long pipe run can leave the whole house without water. Our emergency plumbers start by stopping the water and making the area safe, then explain the repair and confirm the cost before they continue.",
      },
    ],
    details: [
      "Plumbing emergencies rarely happen at a convenient time. A pipe can burst at any time, a toilet can overflow while you’re away, or a water heater can start leaking onto a ceiling. In apartments, one uncontrolled leak can also damage the units below, so quick action matters.",
      "Our emergency plumbers focus first on stopping the water and limiting damage, then on a lasting repair. Where a part isn’t available on the spot, we make the situation safe and return with the right fitting as soon as possible.",
    ],
    crosslink: {
      before: "If your geyser has burst or stopped heating, see our ",
      slug: "water-heater-installation",
      label: "emergency water heater replacement",
      after: " service. We can usually fit a new one the same day.",
    },
    tips: ["Know where your main water isolation valve is and how to close it.", "Switch off the water heater if a pipe near it is leaking.", "Turn off electricity to wet areas only if you can do so safely.", "Take photos of the damage for your landlord or insurer."],
  },
  "hourly-plumber": {
    details: [
      "Booking by the hour is the easiest way to get several small jobs done at once. Instead of paying a separate call-out for each problem, you get a plumber’s time and work through your list in one visit.",
      "It suits new tenants, landlords preparing a unit, and anyone with a growing list of minor fixes: a dripping tap, a running cistern, a loose shower hose, a slow basin and a wobbly mixer.",
    ],
    tips: ["Write your list before the visit so nothing is forgotten.", "Put the most important jobs first.", "Buy specific fittings in advance if you have a preferred brand, or let us supply them.", "Make sure water can be shut off to each area."],
  },
  "drain-blockage-removal": {
    details: [
      "Most drain blockages build up gradually: hair and soap in bathrooms, grease and food in kitchens, and dirt and leaves in balcony drains. By the time water backs up, the blockage is often well established.",
      "We use plungers, hand augers and drain machines to clear the line fully, then flush it to confirm water flows freely. We avoid harsh chemical cleaners, which can damage pipes and are unsafe to leave standing in a sink.",
    ],
    tips: ["Use a hair catch in showers and basins.", "Never pour cooking oil down the kitchen sink.", "Flush only toilet paper — not wipes, even if the label says flushable.", "Clear balcony drains of leaves and dust before heavy rain."],
  },
  "leakage-repair": {
    crosslink: {
      before: "If you cannot see where the water is coming from, our ",
      slug: "leak-detection",
      label: "leak detection service",
      after: " finds hidden leaks behind walls and under floors without breaking more than necessary.",
    },
    sections: [
      {
        heading: "Leaks we repair",
        items: [
          "Dripping taps and mixers",
          "Leaking wash basins and sink traps",
          "Shower and shower hose leaks",
          "Geyser pipe, hose and valve leaks",
          "Jet spray and hand shower hoses",
          "Leaking flush tanks and angle valves",
        ],
      },
      {
        heading: "How a leak repair visit works",
        items: [
          "We find where the water is escaping and shut it off",
          "The worn washer, cartridge, hose or seal is replaced",
          "The connection is refitted and tightened correctly",
          "The repair is tested under pressure and checked for drips",
          "The area is dried off and left clean",
        ],
      },
    ],
    details: [
      "A tap that drips once a second can waste thousands of litres a year, and a slow leak under a basin can quietly rot cabinets and ruin flooring. Fixing leaks early is almost always cheaper than repairing the damage they cause.",
      "Most leaks come from worn washers and cartridges, loose connections, cracked hoses or tired seals. We identify the source, replace the faulty part and test under pressure before we leave.",
    ],
    tips: ["Check under sinks regularly for damp or stains.", "Watch your water bill for unexplained increases.", "Replace flexible hoses every few years.", "Don’t over-tighten connections — it can crack fittings."],
  },
  "leak-detection": {
    details: [
      "Not every leak is visible. Water can travel along pipes and show up far from its source, or stay hidden behind tiles and under floors until damage appears. Guessing leads to unnecessary opening-up.",
      "Our approach is to confirm there is a leak, isolate the section of pipe, then pinpoint the position using non-invasive checks. You get a clear explanation of what was found and what repair is recommended.",
    ],
    tips: ["Turn off every tap and check whether the water meter still moves.", "Look for new damp patches, bubbling paint or lifting tiles.", "Listen for water running when everything is off.", "Act quickly — hidden leaks get worse over time."],
  },
  "tap-mixer-repair-installation": {
    details: [
      "Taps and mixers are used dozens of times a day, so they wear out. Typical faults are dripping spouts, stiff or loose handles, reduced flow caused by limescale, and leaks at the base.",
      "Depending on the age and condition of the tap, a repair — a new cartridge, washer or seal — is often enough. If it’s beyond economic repair, we’ll fit a new tap or mixer and check the connections underneath.",
    ],
    tips: ["Descale aerators with vinegar to restore flow.", "Don’t force a stiff handle — it usually means a worn cartridge.", "Check the isolation valves under the sink work before the visit.", "Choose taps with standard fittings so spare parts are easy to find."],
  },
  "shower-installation": {
    details: [
      "A new shower head can improve your daily routine and cut limescale problems. We install fixed round and rectangular heads, rain heads and hand showers, and replace worn hoses and holders.",
      "Each installation is sealed correctly with thread tape, checked for leaks at the arm and wall connection, and tested at both hot and cold temperatures.",
    ],
    sections: [
      {
        heading: "Shower head and handset replacement",
        body: "Whether you want to replace a shower head with a rain head, fit a new hand shower or swap a cracked handset and hose, we check the thread size and the connection first, then fit and seal it so it doesn’t leak. We can fit a shower head or handset you have bought, or advise on one that suits your shower.",
        items: ["Shower head replacement", "Shower handset and hose replacement", "Rain and rectangular shower heads", "Leak check at the arm and wall connection"],
      },
    ],
    tips: ["Check the thread size of your shower arm before buying.", "Soak limescaled heads in vinegar to restore spray.", "Replace hoses showing kinks or cracks.", "Bring in a friend’s help for heavy rain heads if you plan to install yourself."],
  },
  "toilet-repair": {
    details: [
      "Most toilet problems are simple: a worn flapper, a faulty fill valve, a cracked seat or a partial blockage. Left alone, a running cistern can waste a surprising amount of water every day.",
      "We repair the cistern internals, replace seats and fittings, and clear blockages without damaging the pan. If the toilet needs to be replaced, we can install a new one and test the flush and seal.",
    ],
    tips: ["Add a few drops of food colouring to the cistern — if it shows in the bowl, you have a leak.", "Don’t use bleach tablets in the cistern; they damage rubber seals.", "Avoid flushing wipes, cotton buds and paper towels.", "Keep a plunger handy."],
  },
  "jet-spray-installation": {
    details: [
      "A jet spray (shattaf) is a daily-use fitting in most Dubai bathrooms, so a leaking hose or sticking trigger quickly becomes annoying. Most issues come from worn hoses, tired valves or loose connections.",
      "We replace hoses and heads, fit new angle valves where needed, and install new jet sprays with a secure holder. Brass options last longer in the harsh bathroom environment.",
    ],
    tips: ["Close the angle valve when you’re away for long periods.", "Replace the hose at the first sign of bulging or cracks.", "Choose brass or chrome-plated brass for durability.", "Don’t overtighten plastic fittings."],
  },
};

// Related services shown at the bottom of each service page, so every page links to its closest neighbours.
export const RELATED: Record<string, string[]> = {
  "emergency-plumber": ["leakage-repair", "drain-blockage-removal", "water-heater-service", "leak-detection"],
  "hourly-plumber": ["quick-fix-plumber", "tap-mixer-repair-installation", "leakage-repair"],
  "drain-blockage-removal": ["toilet-repair", "emergency-plumber", "leak-detection"],
  "leakage-repair": ["leak-detection", "tap-mixer-repair-installation", "emergency-plumber"],
  "leak-detection": ["leakage-repair", "emergency-plumber", "water-pump-repair"],
  "tap-mixer-repair-installation": ["leakage-repair", "shower-installation", "quick-fix-plumber"],
  "shower-installation": ["tap-mixer-repair-installation", "leakage-repair", "water-heater-installation"],
  "toilet-repair": ["drain-blockage-removal", "leakage-repair", "emergency-plumber"],
  "jet-spray-installation": ["buy-jet-spray", "toilet-repair", "quick-fix-plumber"],
  "buy-jet-spray": ["jet-spray-installation", "toilet-repair", "hourly-plumber"],
  "water-heater-installation": ["water-heater-service", "emergency-plumber", "shower-installation"],
  "water-heater-service": ["water-heater-installation", "leakage-repair", "emergency-plumber"],
  "water-pump-repair": ["leak-detection", "emergency-plumber", "leakage-repair"],
  "quick-fix-plumber": ["hourly-plumber", "tap-mixer-repair-installation", "leakage-repair"],
};

// details: optional hand-written paragraphs about plumbing in that area, shown after the blurb.
// faqs: optional area-specific questions, added to the generic area FAQs.
// sections: optional hand-written local sections shown under their own headings.
// metaDescription: optional search description replacing the generated one (keep under 160 characters).
export const AREA_EXTRA: Record<string, { blurb: string; homes: string; issues: string[]; details?: string[]; sections?: { heading: string; body: string }[]; metaDescription?: string; faqs?: [string, string][] }> = {
  "dubai-marina": {
    blurb: "Dubai Marina is packed with high-rise apartments and towers, where a leak in one unit can quickly affect neighbours below.",
    homes: "high-rise apartments and serviced residences",
    issues: ["Leaking taps and flush tanks in older towers", "Blocked bathroom and balcony drains", "Water heater faults", "Hidden leaks causing ceiling damp below"],
    details: [
      "Most plumbing calls in Dubai Marina come from apartments in towers, where pipes run inside walls, shafts and false ceilings. When damp appears on a ceiling, the leak is often in the unit above, so we start by tracing where the water is really coming from before opening anything up.",
      "Many Marina buildings ask contractors to register with security or building management before working, and some only allow work at set times. Tell us your tower when you book and we plan the visit around its rules, so the plumber isn't kept waiting at the lobby.",
      "Water heaters in Marina apartments are usually wall-mounted geysers above a false ceiling or inside a bathroom cupboard, and balcony and shower drains collect sand and dust. Replacing a geyser in a tight ceiling space and clearing slow balcony or shower drains are common jobs in Marina apartments.",
    ],
    metaDescription: "Plumber in Dubai Marina for tower apartments: ceiling leaks, geyser replacement, blocked drains, taps and toilets. 8 AM to 8 PM daily. Call +971 52 827 7836.",
    sections: [
      {
        heading: "Water pressure on high and low floors",
        body: "Tall Marina towers pump water up to tanks or booster sets and often fit pressure-reducing valves on lower floors. On a high floor, weak pressure in one bathroom is often a scaled shower head, aerator or mixer cartridge. On a lower floor, very strong pressure can wear out hoses and flush valves early. We check the fittings in your apartment and tell you if the cause is in the building's system instead.",
      },
      {
        heading: "Kitchen and balcony drains in Marina apartments",
        body: "Kitchen sinks in towers drain into a shared stack, so grease and food waste can slow your sink long before it fully blocks. Balcony drains facing the sea collect wind-blown sand and dust, and can overflow onto the floor in heavy rain. We clear the line from your apartment side and flush it until water runs freely.",
      },
      {
        heading: "Booking a plumber for a Marina tower",
        body: "Send us the tower name, the unit number and a photo of the problem on WhatsApp. Visitor parking is limited in many Marina towers, so tell us if the building has a contractor bay or a loading area. With that information, the plumber can register with security on arrival and bring the right parts, which usually means the job is done in one visit.",
      },
    ],
    faqs: [
      ["Why is there water on my ceiling in Dubai Marina?", "In a tower, ceiling damp usually comes from the apartment above: a leaking shower tray, toilet seal, geyser hose or pipe joint. We trace where the water is coming from before opening anything, and tell you if the repair is in the unit above so you can involve the building management."],
      ["Can you replace a geyser above a false ceiling in a Marina apartment?", "Yes. It is one of our most common Marina jobs. We check the access panel size first, then swap the heater and leak-test every joint."],
      ["Why is the water pressure weak in my Dubai Marina apartment?", "If only one tap or shower is weak, it is usually a scaled aerator, shower head or mixer cartridge, which we can clean or replace. If every outlet is weak, the cause may be a valve in your apartment or the building's booster pumps, and we tell you which so you know whether to involve building management."],
      ["Who pays for a leak between two Marina apartments?", "That depends on where the leak starts and on your tenancy or building rules. We find the source and give you a clear explanation of what failed and where, which you can share with your landlord, neighbour or building management."],
    ],
  },
  "jumeirah-village-circle": {
    blurb: "JVC is a busy mix of mid-rise apartment blocks and townhouses, popular with families and tenants.",
    homes: "apartments, townhouses and villas",
    issues: ["Slow kitchen and bathroom drains", "Shower and mixer leaks", "Jet spray replacements", "Pre-handover and move-in snagging jobs"],
    details: [
      "Jumeirah Village Circle has a large number of newer apartment buildings alongside townhouses and villas, and many homes change tenants every year or two. That means a steady flow of move-in and move-out plumbing: dripping mixers, loose jet sprays, running flush tanks and shower heads that need replacing.",
      "In JVC apartments, water usually comes from the building's tanks and pumps, so low pressure in one unit can be a blocked aerator, a faulty mixer or a closed valve rather than a building-wide problem. Our plumber checks the fittings in your unit first and tells you if the issue needs the building's maintenance team.",
      "Townhouses and villas in JVC have their own water heaters and longer pipe runs, so we also handle geyser replacement, hidden leak detection and drain clearing there. If you are moving into a new JVC home, booking one hourly visit to deal with all the snagging items together usually costs less than separate call-outs.",
    ],
    metaDescription: "Plumber in JVC (Jumeirah Village Circle) for apartments and townhouses: leaks, blocked drains, geysers, mixers and jet sprays. Call +971 52 827 7836.",
    sections: [
      {
        heading: "Plumbing in JVC apartments",
        body: "Most JVC homes are in low- and mid-rise apartment buildings spread across the community's numbered districts. The usual calls are dripping mixers, running flush tanks, loose jet sprays, slow basin and shower drains, and geysers that have stopped heating. Many buildings ask contractors to sign in at reception, so tell us the building name and district when you book.",
      },
      {
        heading: "Townhouses and villas in JVC",
        body: "JVC townhouses and villas usually have two or three bathrooms, a kitchen and outdoor taps, each with its own water heater or shared geyser. Leaks under a ground-floor bathroom or behind a kitchen unit can go unnoticed until the skirting or tiles stain, so we check the hoses, valves and visible pipework around the source before recommending a repair.",
      },
      {
        heading: "Drain smells in ground-floor and podium units",
        body: "A bad smell from a floor drain or basin is common in ground-floor JVC apartments and in bathrooms that are not used every day. It usually comes from a floor trap that has dried out or a waste pipe that is partly blocked. Running water into unused drains once a week helps, and if the smell stays, our plumber can clear the line and check the trap.",
      },
    ],
    faqs: [
      ["Why is my water pressure low in a JVC apartment?", "In a single unit, it is usually a blocked aerator or shower head, a worn mixer cartridge or a partly closed valve. If the whole building is affected, it is a matter for the building's pump and tank maintenance team. Our plumber checks your fittings first and tells you which it is."],
      ["Can you fix all my move-in snagging jobs in one visit in JVC?", "Yes. Book an hourly plumber and give us the list: dripping mixers, loose jet sprays, running flush tanks and shower heads can usually be done together, which costs less than separate call-outs."],
      ["Do you cover every district in JVC?", "Yes. We work across Jumeirah Village Circle, in apartment buildings, townhouses and villas. Tell us your building or villa number and district when you book so the plumber can find you quickly."],
      ["Why does my JVC bathroom drain smell?", "Usually because the floor trap has dried out in a bathroom that is not used often, or because hair and soap are building up in the waste pipe. Run water into the drain first. If the smell comes back, we can clear the pipe and check the trap."],
    ],
  },
  "downtown-dubai": {
    blurb: "Downtown Dubai’s towers and residences need careful, tidy work that respects building rules and neighbours.",
    homes: "premium apartments and serviced residences",
    issues: ["Mixer and tap installation", "Concealed leak detection", "Toilet and flush tank repairs", "Water heater servicing"],
    details: [
      "Downtown Dubai is mostly high-rise and mid-rise apartments around the Burj Khalifa and the Boulevard, with the lower-rise Old Town buildings nearby. Bathrooms here often have concealed cisterns, wall-hung toilets and concealed shower mixers, which look clean but hide the working parts behind tiles and panels.",
      "Repairing these fittings means working through small access panels without damaging premium finishes. Our plumbers carry the tools to reach concealed cistern mechanisms and mixer cartridges, and we tell you before the visit if a part needs to be ordered for your brand.",
      "Most Downtown towers ask contractors to register with building management, and some need a work permit for anything beyond a small repair. Give us your building name when you book and we will tell you what it usually requires.",
    ],
    faqs: [
      ["Can you repair a concealed cistern in a Downtown apartment?", "Yes. Most concealed cistern faults, such as a running flush or a slow refill, are fixed through the flush plate opening without removing tiles. If a part is needed, we confirm it and the cost before fitting it."],
      ["Do I need a permit for plumbing work in my Downtown building?", "Small repairs usually only need contractor registration at reception. Larger jobs, such as replacing a water heater or opening a wall, may need a permit from building management. Tell us your building and we will advise."],
    ],
  },
  "business-bay": {
    blurb: "Business Bay combines residential towers and offices, so we handle both home and commercial plumbing calls.",
    homes: "apartments, studios and offices",
    issues: ["Office pantry sink and tap leaks", "Washroom blockages", "Apartment drain clearing", "Water heater installation"],
    details: [
      "Business Bay is a mix of residential towers and office buildings along the Dubai Water Canal, so our calls here are split between apartments and workplaces. In apartments, the usual jobs are blocked basins and shower drains, dripping mixers and geyser faults.",
      "In offices, most problems are in pantries and washrooms that many people use every day: blocked sinks, running urinal and toilet flushes, leaking taps and water dispensers connected to the supply. We can arrange office visits at a time that keeps disruption to a minimum within our 8 AM to 8 PM hours.",
      "As with other tower districts, many buildings ask contractors to register with security first. Tell us your tower and unit when you book so the plumber arrives with what the building needs.",
    ],
    faqs: [
      ["Do you handle office plumbing in Business Bay?", "Yes. We repair pantry sinks, washroom toilets and taps, and blocked drains in offices, as well as plumbing in apartments."],
      ["Can you come before an office opens?", "We work from 8 AM to 8 PM every day, so an early-morning slot is usually the best way to fix office plumbing before most staff arrive."],
    ],
  },
  "palm-jumeirah": {
    blurb: "On the Palm, salt-laden air and a mix of villas and apartments mean fittings can age faster than elsewhere.",
    homes: "villas, townhouses and beachfront apartments",
    issues: ["Corroded taps and fittings", "Outdoor and garden tap repairs", "Leak detection in larger villas", "Geyser and pipe replacement"],
    details: [
      "Palm Jumeirah combines villas on the fronds with apartment buildings along the trunk and the crescent. Being surrounded by sea, outdoor taps, valves and exposed fittings corrode faster than they would inland, and chrome finishes can pit within a few years.",
      "Villas on the fronds usually have several bathrooms, garden taps and their own water heaters, so small leaks can go unnoticed in rooms that are not used every day. A whole-villa check of taps, hoses, flush tanks and geysers is a sensible job before a summer away.",
      "Apartments on the trunk are more like other tower homes: the usual calls are blocked drains, dripping mixers and geyser replacements, with building access arranged through management or security.",
    ],
    faqs: [
      ["Why do taps corrode faster on the Palm?", "Salt in the sea air attacks metal fittings, especially outdoor taps and valves. Replacing them with good-quality brass or stainless fittings and checking them once a year helps them last longer."],
      ["Can you check my Palm villa before I travel?", "Yes. We check taps, hoses, flush tanks, the water heater and visible pipework for leaks, and tell you about anything that should be fixed before you leave the villa empty."],
    ],
  },
  "emirates-hills": {
    blurb: "Emirates Hills’ large luxury villas often have multiple bathrooms and long pipe runs, where small leaks can go unnoticed.",
    homes: "large luxury villas",
    issues: ["Multi-bathroom leak checks", "Premium tap and mixer fitting", "Water heater service", "Drain clearing in villa lines"],
    details: [
      "Emirates Hills is a gated community of large private villas, many of them custom-built. A single home can have many bathrooms, a kitchen and a show kitchen, staff quarters and outdoor taps, all on long pipe runs, so a small leak in a guest bathroom can run for weeks before anyone notices.",
      "Larger villas may have several water heaters, and some have water tanks and booster pumps. We service and replace heaters, find hidden leaks along longer pipe runs and repair pumps that struggle to keep the pressure up on upper floors.",
      "Fittings in these homes are often premium European brands. We tell you before the visit if a cartridge or part has to be ordered, so the plumber arrives able to finish the job.",
    ],
    faqs: [
      ["Can you check every bathroom in an Emirates Hills villa for leaks?", "Yes. We go room by room through taps, mixers, flush tanks, jet sprays and visible pipework, and check the water heaters, then give you a list of what needs fixing."],
      ["Do you repair water pumps in Emirates Hills villas?", "Yes. If upstairs pressure is weak or the pump keeps cycling on and off, our water pump repair service can find the cause and fix it."],
    ],
  },
  "arabian-ranches": {
    blurb: "Arabian Ranches is a family villa community where busy households put steady demand on plumbing.",
    homes: "family villas and townhouses",
    issues: ["Garden and outdoor tap repairs", "Blocked kitchen sinks", "Toilet cistern repairs", "Geyser replacement"],
    details: [
      "Arabian Ranches is a villa and townhouse community that has been lived in for many years, alongside the newer Arabian Ranches 2 and 3. In the older neighbourhoods, original fittings such as mixer cartridges, flush valves and geyser hoses are often reaching the end of their life.",
      "Family homes here use a lot of water: busy kitchens, several bathrooms and gardens. That puts steady demand on kitchen sink drains, garden taps and water heaters, and it is common for one visit to cover a blocked sink, a leaking outdoor tap and a tired geyser.",
      "Outdoor taps and the pipes feeding them sit in strong sun all year, so they crack and leak more often than indoor fittings. We replace them with sturdier fittings and check the supply valve while we are there.",
    ],
    faqs: [
      ["Do you cover Arabian Ranches 2 and 3?", "Yes. We work across Arabian Ranches, Arabian Ranches 2 and Arabian Ranches 3."],
      ["My garden tap keeps leaking. Can you replace it?", "Yes. We replace outdoor taps and the washers or valves behind them, and check for leaks along the pipe where it is exposed."],
    ],
  },
  jumeirah: {
    blurb: "Jumeirah has many established villas and low-rise buildings, where older pipework is a common cause of call-outs.",
    homes: "older villas and low-rise apartments",
    issues: ["Ageing pipe and fitting leaks", "Slow drains", "Tap and mixer replacement", "Hidden leak detection"],
    details: [
      "Jumeirah covers Jumeirah 1, 2 and 3 along the coast, with many older villas and low-rise buildings. In homes that have been extended or renovated over the years, the pipework can be a mix of old and new, and joints between the two are a common source of leaks.",
      "Many older villas still use roof water tanks fed by a pump, so low pressure or no water upstairs can be a pump, float valve or tank problem rather than a fault in the taps. We check the whole supply from the tank to the fitting.",
      "Drains in older houses also tend to run slower as years of build-up narrow the pipes. Clearing the line properly with a drain machine, rather than with chemicals, usually brings the flow back.",
    ],
    faqs: [
      ["Why is there no water upstairs in my Jumeirah villa?", "In villas with a roof tank, the usual causes are a pump that has stopped, a stuck float valve or an empty tank. We check the pump and the tank first, then the pipework and taps."],
      ["Can you replace old pipework in a Jumeirah villa?", "We repair and replace leaking sections of pipe and fittings. For larger re-piping jobs, we inspect first and give you a quote before any work starts."],
    ],
  },
  "al-barsha": {
    blurb: "Al Barsha offers a broad mix of apartments and villas close to major roads, making quick call-outs practical.",
    homes: "apartments and villas",
    issues: ["Dripping taps and mixers", "Blocked drains", "Shower head replacement", "Water heater faults"],
    details: [
      "Al Barsha runs from the apartment buildings of Barsha 1 near Mall of the Emirates to the villas of Barsha 2 and 3 and the newer buildings of Barsha South. So our jobs here range from a dripping mixer in a rented flat to a geyser replacement in a family villa.",
      "In Barsha 1 apartments, the most common calls are blocked kitchen sinks and shower drains, running flush tanks and water heater faults. In the villas, we also deal with outdoor taps, roof tanks and pumps, and leaks along longer pipe runs.",
      "Al Barsha sits close to Sheikh Zayed Road and Umm Suqeim Street, which makes it straightforward to reach from neighbouring areas. Tell us your sector and building or villa number when you book.",
    ],
    faqs: [
      ["Do you work in Barsha South and Barsha Heights too?", "Yes. We cover Al Barsha 1, 2 and 3, Barsha South and Barsha Heights."],
      ["Can you replace a water heater in an Al Barsha villa?", "Yes. We remove the old heater, fit the new one with new hoses and valves where needed, and test it before we leave."],
    ],
  },
  "dubai-hills-estate": {
    blurb: "Dubai Hills Estate’s newer homes usually need installation and snagging work rather than major repairs.",
    homes: "newer villas, townhouses and apartments",
    issues: ["Move-in fitting installation", "Jet spray and shower fitting", "Minor leak snagging", "Water heater installation"],
    details: [
      "Dubai Hills Estate is a newer community, with villa clusters such as Maple and Sidra and apartment buildings around Dubai Hills Park. Many homes are only a few years old, so the work is less about worn-out fittings and more about snagging, upgrades and small installation jobs.",
      "Typical requests are fitting a jet spray or new shower head, fixing a loose or dripping mixer, adjusting a flush that keeps running, and installing a larger water heater. New homes can also show small leaks at joints as they settle in, which are quick to fix when caught early.",
      "If your home is still within the developer's defects period, check with them first, as some faults may be covered. For anything outside it, or for upgrades, we can help.",
    ],
    faqs: [
      ["My Dubai Hills home is new. Should I call the developer or a plumber?", "If the home is still within the developer's defects period, report the fault to them first, as it may be covered. For upgrades, new fittings or anything outside that period, book us."],
      ["Can you install fittings I bought myself?", "Yes. We fit customer-supplied taps, mixers, shower heads and jet sprays, and check every connection for leaks."],
    ],
  },
  "jumeirah-lake-towers": {
    blurb: "JLT’s clusters of towers have lots of rental flats, where fast repairs between tenancies are common.",
    homes: "tower apartments and offices",
    issues: ["Between-tenancy plumbing checks", "Flush tank repairs", "Drain blockage removal", "Leak repair"],
    details: [
      "JLT's towers are grouped in clusters around the lakes, with apartments and offices sometimes in the same building. A large share of the apartments are rented, so many of our jobs here happen between tenancies, when landlords and agents want everything working before the next move-in.",
      "Between-tenancy checks usually cover every tap, mixer, flush tank, jet spray and drain in the apartment, plus the water heater. Fixing everything in one visit avoids complaints from new tenants in their first week.",
      "In the offices, pantry sinks and washrooms are the usual call-outs. As with other tower districts, register with the building first: tell us your cluster and tower when you book.",
    ],
    faqs: [
      ["Can you do a plumbing check between tenants in JLT?", "Yes. We check every fitting, drain and the water heater, fix what we can on the spot and give you a list of anything that needs parts."],
      ["Do you work in JLT offices?", "Yes. We repair pantry sinks, washroom toilets and taps, and blocked drains in JLT offices."],
    ],
  },
  mirdif: {
    blurb: "Mirdif’s family villas and townhouses are used heavily, so regular small plumbing issues are common.",
    homes: "family villas and townhouses",
    issues: ["Blocked kitchen and bathroom drains", "Garden tap leaks", "Toilet repairs", "Geyser replacement"],
    details: [
      "Mirdif is an established family community of villas and townhouses near the airport, with newer developments such as Uptown Mirdif and the Ghoroob apartments. Homes here are lived in heavily, so kitchen sinks, toilets and water heaters see a lot of use.",
      "Many Mirdif villas have roof tanks and pumps, gardens with outdoor taps, and extensions added over the years. Low upstairs pressure, garden tap leaks and slow drains in older sections of the house are some of the most common calls.",
      "For family homes, one visit to deal with several small jobs at once, such as a dripping tap, a running flush and a slow sink, is usually the most cost-effective way to book.",
    ],
    faqs: [
      ["Do you cover Uptown Mirdif and the Ghoroob apartments?", "Yes. We work across Mirdif, including Uptown Mirdif and the Ghoroob apartments."],
      ["Why is my Mirdif villa's water pressure low upstairs?", "It is often the pump or the roof tank's float valve. We check those first, then the pipework and fittings."],
    ],
  },
};
