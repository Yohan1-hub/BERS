// Contenido base para los cursos que en el repositorio solo tenian metadatos.
// Cada modulo: [titulo, descripcion, [4 puntos clave]].
export const outlines = {
  "first-aid": {
    intro: "This course builds confidence to recognise an emergency, provide basic life support and care for common injuries until professional help arrives.",
    outcomes: [
      "Assess a scene safely and call for help correctly.",
      "Perform high-quality CPR and use an AED.",
      "Control bleeding and manage wounds and fractures.",
      "Apply basic triage and hand over information clearly.",
    ],
    modules: [
      ["Assessment and scene safety", "How to size up an emergency and protect yourself and others.", ["Check the scene for hazards before approaching anyone.", "Use DRABC: danger, response, airway, breathing and circulation.", "Call emergency services early and give an exact location.", "Ask for consent and send a bystander to guide help."]],
      ["CPR and airway support", "Recognition of cardiac arrest and the priorities of basic life support.", ["Check breathing and pulse for no more than ten seconds.", "Push hard and fast in the centre of the chest, 100 to 120 times per minute.", "Allow full chest recoil and minimise interruptions.", "Apply an AED as soon as one is available and follow its prompts."]],
      ["Wounds, bleeding and fractures", "Practical care for injuries that can deteriorate quickly.", ["Apply direct pressure with a clean dressing to control bleeding.", "Never remove an embedded object; stabilise it with dressings.", "Immobilise a suspected fracture before moving the person.", "Treat shock by keeping the person warm, calm and lying down."]],
      ["Triage and handover", "Making good decisions when several people need help.", ["Use a simple triage system such as START to prioritise care.", "Treat the most urgent life-threatening conditions first.", "Keep a short written record of findings and care given.", "Hand over using a structured format such as SBAR."]],
    ],
  },
  "fire-safety": {
    intro: "Fire safety depends on prevention, preparation and a calm, rehearsed response. This course covers the fire triangle, evacuation and the correct use of extinguishers.",
    outcomes: ["Explain how fires start and spread.", "Plan and lead a safe evacuation.", "Choose and use the right extinguisher.", "Run drills and improve plans after an incident."],
    modules: [
      ["Fire behaviour and prevention", "The conditions that create fire and the controls that stop it.", ["Fire needs heat, fuel and oxygen; removing any one breaks the triangle.", "Control ignition sources such as hot work, sparks and faulty wiring.", "Store combustibles away from heat and keep exits unobstructed.", "Report damaged equipment and unsafe housekeeping immediately."]],
      ["Evacuation planning", "Routes, alarms and accountability during a building evacuation.", ["Know at least two exit routes from every workspace.", "Sound the alarm and follow the site evacuation plan without delay.", "Assist visitors and people with limited mobility as planned.", "Account for everyone at the designated assembly point."]],
      ["Fire extinguishers", "Selecting and operating portable extinguishers safely.", ["Use the PASS method: pull, aim, squeeze and sweep.", "Match the extinguisher class to the type of fuel involved.", "Only tackle a small fire when you have a clear escape route.", "Inspect pressure, seals and inspection tags on a schedule."]],
      ["Drills and post-incident review", "Testing plans and learning from what actually happened.", ["Run evacuation drills at the frequency required by your site.", "Observe timing, communication and assembly accountability.", "Record problems such as blocked exits or missing wardens.", "Update the plan after each drill or real incident."]],
    ],
  },
  "hazmat-awareness": {
    intro: "This awareness course teaches how to recognise hazardous materials, understand labels and safety data, and take safe first actions at a spill or exposure.",
    outcomes: ["Recognise GHS labels, placards and UN numbers.", "Identify routes of exposure and required PPE.", "Take safe first actions at a spill.", "Use the emergency response guide and shipping papers."],
    modules: [
      ["Identifying hazardous materials", "The marking systems that communicate danger quickly.", ["Read GHS pictograms, signal words and hazard statements on labels.", "Recognise DOT placards and four-digit UN identification numbers.", "Consult the Safety Data Sheet before handling any chemical.", "Check storage compatibility and segregation rules."]],
      ["Exposure routes and PPE", "How chemicals enter the body and how to protect against it.", ["Exposure occurs by inhalation, skin contact, ingestion or injection.", "Acute effects appear quickly; chronic effects may develop over years.", "Select gloves, goggles and respiratory protection for the specific hazard.", "Inspect seals, fit and condition of PPE before use."]],
      ["Spill response basics", "Safe first actions without putting yourself at risk.", ["Isolate the area and keep unnecessary people away.", "Notify the designated coordinator with location and material.", "Use only compatible absorbent material and approved containers.", "Never enter an unknown atmosphere without trained rescue support."]],
      ["Transport and documentation", "Information available during transport incidents.", ["Shipping papers identify the material, quantity and emergency contact.", "The Emergency Response Guidebook gives initial isolation distances.", "Secure the scene and approach from upwind when safe to do so.", "Preserve labels and documents for the incident report."]],
    ],
  },
  "workplace-safety": {
    intro: "A practical introduction to occupational safety management, hazard control, personal protective equipment and incident reporting under an OSHA-style framework.",
    outcomes: ["Understand core employer and worker duties.", "Complete a basic hazard assessment.", "Select and use PPE correctly.", "Report incidents and near misses effectively."],
    modules: [
      ["Safety framework and duties", "How regulations and company policies assign responsibility.", ["Employers must provide a workplace free of recognised serious hazards.", "Workers must follow safe procedures and report hazards promptly.", "Hazard communication requires labels, safety data sheets and training.", "Keep required injury and training records up to date."]],
      ["Hazard assessment and control", "Finding risks and choosing effective controls.", ["Walk the workspace and look for physical, chemical and ergonomic hazards.", "Apply the hierarchy: eliminate, substitute, engineer, administrate, protect.", "Use a job safety analysis for tasks with multiple steps.", "Reassess controls after any change in equipment or process."]],
      ["PPE and ergonomics", "Protecting the worker and preventing strain injuries.", ["Choose PPE based on the hazard assessment, not on convenience.", "Train workers in donning, doffing, fit and limitations of PPE.", "Adjust workstations to keep neutral postures and reduce reaching.", "Report discomfort early to prevent a cumulative injury."]],
      ["Incident reporting and follow-up", "Learning from events instead of assigning blame.", ["Report near misses as well as injuries and damage.", "Preserve the scene and collect factual information quickly.", "Identify root causes rather than stopping at the immediate cause.", "Verify that corrective actions were completed and effective."]],
    ],
  },
  "confined-space": {
    intro: "Confined spaces can kill within minutes. This course covers recognition, atmospheric testing, permits, isolation and non-entry rescue essentials.",
    outcomes: ["Recognise a permit-required confined space.", "Test oxygen, flammability and toxicity before entry.", "Complete an entry permit and isolate energy.", "Describe safe rescue arrangements."],
    modules: [
      ["Recognition and hazards", "What makes a space confined and dangerous.", ["A confined space has limited entry, restricted ventilation and is not designed for occupancy.", "Permit-required spaces may contain hazardous atmosphere, engulfment or configuration hazards.", "Tanks, pits, vaults, sewers and hoppers are common examples.", "Post signs and prevent unauthorised entry at all times."]],
      ["Testing and ventilation", "Atmospheric checks that must happen before and during entry.", ["Test oxygen, flammable gases and toxic gases in that order.", "Safe oxygen range is 19.5 to 23.5 percent.", "Ventilate continuously when the atmosphere may change.", "Use calibrated instruments and record every reading."]],
      ["Permits and isolation", "The administrative and physical barriers to entry.", ["Complete a written permit listing hazards, controls and authorisation.", "Apply lockout or tagout to all energy sources before entry.", "Install barriers and blinding where needed to prevent accidental flow.", "Assign an attendant who stays outside and monitors the entrant."]],
      ["Rescue and emergency arrangements", "Planning for the moment something goes wrong.", ["Plan for non-entry rescue using a retrieval system first.", "Never attempt an untrained entry to rescue someone.", "Keep communication and a means of summoning help available.", "Review and practise the rescue plan before every campaign."]],
    ],
  },
  "environmental-compliance": {
    intro: "An overview of environmental permits, air and water controls, waste duties and the audits that keep an organisation compliant.",
    outcomes: ["Navigate the main environmental regulations.", "Understand permit limits and monitoring duties.", "Classify and track waste correctly.", "Prepare for and follow up an internal audit."],
    modules: [
      ["Regulatory framework", "The laws and agencies that shape environmental duties.", ["EPA regulations set national standards for air, water and waste.", "State and local rules may impose additional permit conditions.", "A permit defines what you may emit, discharge or dispose of.", "Non-compliance can bring fines, orders and reputational damage."]],
      ["Air and water permits", "Monitoring and reporting obligations at the facility.", ["Discharge limits and emission limits must be measured as specified.", "Stormwater plans require best management practices and inspections.", "Keep monitoring records and submit reports on schedule.", "Investigate and report any exceedance promptly."]],
      ["Waste management", "From generation to final disposal.", ["Classify waste as hazardous or non-hazardous before storage.", "Label and date containers and keep them closed and compatible.", "Use a manifest or electronic record for hazardous waste movements.", "Store waste on an impervious surface with spill protection."]],
      ["Audits and records", "Verifying compliance instead of assuming it.", ["Plan audits against the permit and applicable regulations.", "Interview operators and inspect logs, labels and storage areas.", "Document nonconformities with evidence and assign owners.", "Track corrective actions to closure and retain records."]],
    ],
  },
  "quality-management": {
    intro: "This course introduces ISO 9001 thinking: customer focus, process control, documented procedures, internal audits and continual improvement.",
    outcomes: ["Describe the ISO 9001 principles.", "Control documents and records.", "Plan and report an internal audit.", "Use PDCA and KPIs to improve processes."],
    modules: [
      ["ISO 9001 principles", "The ideas behind a quality management system.", ["Customer focus drives the definition of quality.", "A process approach manages activities as linked, measurable steps.", "Leadership and engagement make the system work in practice.", "Continual improvement is built into every process."]],
      ["Documentation and records", "What must be written, controlled and retained.", ["Use a quality manual or equivalent top-level description.", "Control procedures so only current approved versions are available.", "Keep records that provide evidence of conformity and traceability.", "Define retention periods and protect records from loss."]],
      ["Audits and nonconformities", "Checking whether the system actually works.", ["Plan internal audits against the standard and your own procedures.", "Audit objectively and report findings with objective evidence.", "Treat a nonconformity with containment, root cause and correction.", "Verify that corrective actions prevent recurrence."]],
      ["Metrics and improvement", "Using data to make better decisions.", ["Define KPIs linked to customer requirements and process performance.", "Apply Plan, Do, Check, Act to improvement projects.", "Review performance data in management reviews.", "Prioritise actions by risk, cost and customer impact."]],
    ],
  },
  "emergency-planning": {
    intro: "Learn how to build an all-hazards emergency plan, assign roles, coordinate resources and test the plan through exercises.",
    outcomes: ["Identify hazards and vulnerable groups.", "Write a practical emergency plan.", "Organise resources and mutual aid.", "Run exercises and after-action reviews."],
    modules: [
      ["Hazard identification", "Understanding what can happen and who is affected.", ["Use an all-hazards approach: natural, technological and human-caused.", "Map hazards against people, assets and the environment.", "Include vulnerable populations and access needs in the assessment.", "Rank risks by likelihood and consequence."]],
      ["Plan development", "Turning assessment into a usable plan.", ["Define roles, authority and an activation process using ICS principles.", "Establish communications, evacuation and shelter procedures.", "Write simple checklists that work under stress.", "Keep contact lists current and available offline."]],
      ["Resources and mutual aid", "Knowing what you have and what you can borrow.", ["Inventory equipment, supplies and trained personnel.", "Agree mutual aid and support arrangements in advance.", "Define staging, dispatch and resource tracking procedures.", "Plan for replenishment after a prolonged incident."]],
      ["Exercises and improvement", "Testing the plan before the real event.", ["Start with tabletop exercises, then move to functional and full-scale drills.", "Assign observers and capture objective timing and decisions.", "Produce an after-action report with strengths and improvements.", "Update the plan and train staff on the changes."]],
    ],
  },
  "industrial-hygiene": {
    intro: "Recognition, evaluation and control of workplace hazards, with practical exposure assessment and health surveillance.",
    outcomes: ["Recognise chemical, physical and biological hazards.", "Interpret exposure limits and monitoring results.", "Apply the hierarchy of controls.", "Maintain exposure and health records."],
    modules: [
      ["Hazard recognition", "Building a complete picture of workplace exposures.", ["Identify chemical, physical, biological and ergonomic agents.", "Review SDS information, processes and work practices.", "Look for peaks of exposure during maintenance and cleaning.", "Talk to workers about tasks that are not in the procedure."]],
      ["Exposure assessment", "Measuring and interpreting exposure.", ["Compare measurements with occupational exposure limits such as TLVs.", "Use personal sampling for the worker's breathing zone.", "Document sampling method, duration and uncertainty.", "Identify trends and repeat monitoring after process changes."]],
      ["Control strategies", "Reducing exposure at the source.", ["Elimination and substitution are more reliable than PPE.", "Use local exhaust ventilation to capture contaminants at origin.", "Rotate work and isolate processes to reduce individual dose.", "Select PPE only after higher-order controls are considered."]],
      ["Health surveillance and records", "Protecting workers over the long term.", ["Provide fitness-for-duty and periodic health checks where required.", "Keep confidential exposure and medical records.", "Track symptoms and trends across a group of workers.", "Use findings to trigger further investigation and controls."]],
    ],
  },
  "general-biology": {
    intro: "A foundation in cells, ecology, biodiversity and human impacts, connecting biological ideas to environmental practice.",
    outcomes: ["Explain cell structure and basic metabolism.", "Describe energy flow in ecosystems.", "Explain adaptation and classification.", "Recognise major human impacts on ecosystems."],
    modules: [
      ["Cells and metabolism", "The basic unit of life and how it obtains energy.", ["Prokaryotic cells lack a nucleus; eukaryotic cells have membrane-bound organelles.", "Mitochondria produce ATP through cellular respiration.", "Photosynthesis converts light energy into chemical energy in plants.", "Homeostasis keeps internal conditions within a workable range."]],
      ["Ecosystems and energy flow", "How organisms interact and exchange energy.", ["Producers capture energy; consumers and decomposers transfer it.", "Food webs show multiple pathways of energy and nutrients.", "Nutrient cycles such as carbon and nitrogen recycle matter.", "Population size is limited by resources, predation and disease."]],
      ["Biodiversity and evolution", "How species are named, related and adapted.", ["Classification uses domain, kingdom, phylum, class, order, family, genus and species.", "Natural selection favours heritable traits that improve survival and reproduction.", "Genetic and species diversity support ecosystem resilience.", "Isolation can lead to speciation over long periods."]],
      ["Human impacts", "The ecological consequences of our choices.", ["Habitat loss and fragmentation are leading drivers of biodiversity decline.", "Pollution changes soil, water and air quality.", "Overexploitation can collapse populations and food webs.", "Conservation combines protection, restoration and sustainable use."]],
    ],
  },
  "water-quality": {
    intro: "An applied course on physical, chemical and biological water quality, watershed processes and monitoring programs.",
    outcomes: ["Measure and interpret core water parameters.", "Use biological indicators of condition.", "Explain watershed impacts.", "Collect defensible monitoring data."],
    modules: [
      ["Physical and chemical parameters", "The measurements that describe water condition.", ["Temperature controls dissolved oxygen capacity and metabolic rates.", "pH indicates acidity and affects the toxicity of many substances.", "Dissolved oxygen below about 5 mg/L stresses many aquatic organisms.", "Turbidity reduces light penetration and can carry pollutants."]],
      ["Biological indicators", "Using living organisms as evidence of water quality.", ["Macroinvertebrate communities reflect long-term stream condition.", "Coliform bacteria indicate possible faecal contamination.", "Excess nutrients can drive algal blooms and oxygen depletion.", "Bioindicators integrate effects that a single sample may miss."]],
      ["Watershed management", "How land use shapes the water that reaches a river.", ["Runoff carries sediment, nutrients and chemicals from the land.", "Riparian buffers slow flow, trap sediment and shade the channel.", "Impervious surfaces increase peak flows and reduce infiltration.", "Erosion control protects both water quality and habitat."]],
      ["Monitoring and standards", "Collecting data that stand up to scrutiny.", ["Follow a sampling plan with defined locations, times and methods.", "Use a chain of custody to preserve sample integrity.", "Compare results with applicable water quality criteria.", "Calibrate field instruments and document every measurement."]],
    ],
  },
  "wildlife-conservation": {
    intro: "Practical conservation biology: habitat, population monitoring, threats and the management of protected areas.",
    outcomes: ["Assess habitat quality and connectivity.", "Choose appropriate survey methods.", "Identify and mitigate major threats.", "Explain protected-area management basics."],
    modules: [
      ["Habitat and ecology", "Why place and structure matter to wildlife.", ["Species occupy niches defined by food, cover, water and space.", "Home range size reflects body size, diet and habitat quality.", "Corridors allow movement and reduce isolation of populations.", "Edge effects can change microclimate and increase predation."]],
      ["Population monitoring", "Estimating abundance and trends without disturbing animals.", ["Camera traps provide presence, activity and abundance indices.", "Distance sampling and transects support population estimates.", "Mark-recapture methods require careful assumptions about detection.", "Repeat surveys with consistent methods to detect trends."]],
      ["Threats and mitigation", "The main pressures on wildlife and practical responses.", ["Poaching and illegal trade require enforcement and community action.", "Habitat fragmentation is reduced by corridors and restoration.", "Invasive species compete, prey on or disease native fauna.", "Conflict mitigation includes fencing, deterrents and compensation."]],
      ["Protected area management", "Turning designation into effective conservation.", ["Zoning separates strict protection from compatible human use.", "Patrols and monitoring verify that rules are followed.", "Community participation improves compliance and local support.", "Managers use indicators to adapt actions over time."]],
    ],
  },
  "climate-biology": {
    intro: "How a changing climate affects physiology, species ranges, ecosystems and the adaptation responses available to managers.",
    outcomes: ["Explain climate drivers and feedbacks.", "Describe phenological and distribution shifts.", "Recognise ecosystem impacts.", "Identify adaptation and monitoring options."],
    modules: [
      ["Climate drivers", "The physical mechanisms behind biological change.", ["Greenhouse gases trap outgoing longwave radiation and warm the surface.", "The carbon cycle moves carbon between atmosphere, ocean, land and rocks.", "Feedbacks such as ice-albedo can amplify initial warming.", "Warming changes the frequency and intensity of extreme events."]],
      ["Phenology and distribution", "Changes in timing and place.", ["Earlier flowering and migration are widely observed responses.", "Species are moving poleward and to higher elevations.", "Mismatches can arise when linked species shift at different rates.", "Long-term records are essential to separate trends from variation."]],
      ["Ecosystem impacts", "Effects on ecosystems and the services they provide.", ["Ocean warming and acidification drive coral bleaching.", "Drought and heat increase tree mortality and fire risk.", "Changes in water temperature alter fish habitat and food webs.", "Ecosystem impacts combine warming with land use and pollution."]],
      ["Adaptation and monitoring", "Reducing harm and tracking what works.", ["Protect refugia and connectivity to support range shifts.", "Assisted migration may be considered after careful risk review.", "Monitor indicators such as phenology, abundance and range limits.", "Adapt management as new monitoring evidence becomes available."]],
    ],
  },
  "environmental-microbiology": {
    intro: "An introduction to environmental microbes, waterborne pathogens, biogeochemical cycles and safe field and laboratory methods.",
    outcomes: ["Recognise major microbial groups.", "Explain waterborne pathogen risks.", "Describe nutrient cycling by microbes.", "Apply basic sampling and biosafety practice."],
    modules: [
      ["Microbial groups", "The organisms that drive environmental processes.", ["Bacteria are single-celled prokaryotes with rapid reproduction.", "Viruses require host cells and can persist outside a host.", "Fungi decompose organic matter and form extensive hyphal networks.", "Protozoa graze on bacteria and include several waterborne pathogens."]],
      ["Waterborne pathogens", "Microorganisms that make water unsafe.", ["Faecal coliforms indicate possible contamination by pathogens.", "Legionella grows in warm water systems and can cause pneumonia.", "Giardia and Cryptosporidium resist conventional chlorination.", "Treatment barriers and monitoring reduce exposure risk."]],
      ["Soil and nutrient cycles", "How microbes recycle matter.", ["Decomposition returns carbon and nutrients to the soil.", "Nitrifying bacteria convert ammonia to nitrate in the nitrogen cycle.", "Anaerobic microbes produce methane in waterlogged environments.", "Microbial activity depends on moisture, temperature and oxygen."]],
      ["Field and lab methods", "Sampling without contaminating the result or the worker.", ["Use sterile containers and follow a documented sampling plan.", "Keep samples cool and within holding times.", "Apply biosafety levels appropriate to the suspected hazard.", "Disinfect equipment and dispose of cultures as regulated waste."]],
    ],
  },
  "disaster-risk-reduction": {
    intro: "Community-based disaster risk reduction: understanding vulnerability, assessing risk, choosing mitigation and preparing for recovery.",
    outcomes: ["Define hazard, exposure, vulnerability and capacity.", "Run a participatory community assessment.", "Select proportionate mitigation measures.", "Link preparedness with early recovery."],
    modules: [
      ["Risk concepts", "The language of disaster risk reduction.", ["Risk combines hazard, exposure and vulnerability.", "A hazard is a dangerous event; a disaster occurs when it hits vulnerability.", "Capacity reduces risk and determines how fast recovery happens.", "Communities are both affected by risk and agents of change."]],
      ["Community assessment", "Gathering local knowledge and mapping risk.", ["Use participatory maps to mark hazards, assets and safe routes.", "Interview different groups because vulnerability is not uniform.", "Combine local knowledge with scientific and historical data.", "Validate findings with the community before acting on them."]],
      ["Mitigation measures", "Reducing the impact before disaster strikes.", ["Structural measures include barriers, drainage and strengthened buildings.", "Non-structural measures include land-use planning and building codes.", "Protect ecosystems that naturally reduce flood and storm impacts.", "Prioritise measures by risk reduction, cost and feasibility."]],
      ["Preparedness and recovery", "Plans, warnings and livelihoods.", ["Establish clear warning and evacuation procedures.", "Pre-position supplies and agree who has decision authority.", "Plan early recovery so livelihoods restart quickly.", "Review decisions after each event and update the plan."]],
    ],
  },
  "early-warning-systems": {
    intro: "The four elements of an effective people-centred early warning system: risk knowledge, monitoring, dissemination and response capability.",
    outcomes: ["Build risk knowledge into thresholds.", "Design monitoring and forecasting arrangements.", "Communicate warnings clearly.", "Maintain response capability over time."],
    modules: [
      ["Risk knowledge", "The evidence behind a warning.", ["Map hazards, exposure and vulnerability in the community.", "Use historical events to understand likely impacts.", "Define thresholds that trigger specific actions.", "Update risk information as land use and population change."]],
      ["Monitoring and forecasting", "Observing the hazard and predicting its path.", ["Combine instruments, field observers and forecast models.", "Check sensor calibration and data quality daily.", "Use more than one data source for critical decisions.", "Document uncertainty instead of hiding it."]],
      ["Dissemination and communication", "Getting the message to the people who need it.", ["Use multiple channels: sirens, radio, SMS, social media and wardens.", "Write short, specific messages with location and required action.", "Repeat messages and confirm receipt where possible.", "Design messages for different languages and abilities."]],
      ["Response and maintenance", "Making sure the system keeps working.", ["Link each warning level to a documented standard procedure.", "Train responders and run regular drills.", "Review missed and false alarms with the community.", "Budget for maintenance, replacement and continuous improvement."]],
    ],
  },
  "risk-assessment": {
    intro: "A structured approach to identifying, analysing, evaluating and treating risk, with practical scoring and monitoring.",
    outcomes: ["Identify hazards and scenarios.", "Analyse likelihood and consequence.", "Apply evaluation criteria.", "Treat and monitor risk over time."],
    modules: [
      ["Risk identification", "Finding what could go wrong and why.", ["List hazards, affected people, assets and processes.", "Describe realistic scenarios rather than vague concerns.", "Consult workers and stakeholders who know the task.", "Review incidents, audits and near misses as evidence."]],
      ["Risk analysis", "Estimating likelihood and consequence.", ["Use a consistent scale for likelihood and consequence.", "A risk matrix helps prioritise but does not remove judgement.", "Consider existing controls before scoring residual risk.", "Record assumptions so others can challenge the estimate."]],
      ["Evaluation criteria", "Deciding what is acceptable.", ["Define risk tolerance and legal requirements in advance.", "Apply the ALARP principle where risk must be reduced as low as reasonably practicable.", "Prioritise high and very high risks for immediate treatment.", "Escalate decisions that exceed your authority."]],
      ["Treatment and monitoring", "Putting controls in place and keeping them effective.", ["Choose controls using the hierarchy: eliminate, substitute, engineer, administrate, protect.", "Assign an owner and a completion date for each action.", "Monitor indicators and verify controls in the field.", "Reassess risk when the task, people or environment change."]],
    ],
  },
  "climate-risk-analysis": {
    intro: "How to translate climate projections into decisions: hazards, exposure, vulnerability, scenarios and adaptation options.",
    outcomes: ["Identify relevant climate hazards.", "Assess exposure and vulnerability.", "Use scenarios and handle uncertainty.", "Select and monitor adaptation options."],
    modules: [
      ["Climate hazards", "Which changes matter for your system.", ["Consider heat, heavy rainfall, flood, drought, storm and sea-level rise.", "Look at changes in frequency, intensity, duration and timing.", "Compound events can cause more damage than a single hazard.", "Local topography and land use can amplify a hazard."]],
      ["Exposure and vulnerability", "Who and what is actually at risk.", ["Map people, assets and services in the hazard zone.", "Vulnerability depends on sensitivity and adaptive capacity.", "Critical infrastructure failures cascade across services.", "Disaggregate data because impacts are rarely equal."]],
      ["Scenario analysis", "Working with projections and uncertainty.", ["Use scenarios rather than a single predicted future.", "Combine global pathways with local downscaled information.", "Test decisions against a range of plausible futures.", "State uncertainty clearly and choose robust actions."]],
      ["Adaptation options", "From analysis to implementation.", ["No-regret measures deliver benefits under many scenarios.", "Nature-based options can reduce risk and support biodiversity.", "Assign costs, responsibilities and timelines to each option.", "Monitor indicators and adjust as conditions change."]],
    ],
  },
  "humanitarian-logistics": {
    intro: "The essentials of humanitarian supply chains: assessing needs, procuring, warehousing, moving goods and being accountable to affected people.",
    outcomes: ["Describe the humanitarian supply chain.", "Plan procurement and lead times.", "Manage warehouse and stock records.", "Track shipments and report on delivery."],
    modules: [
      ["Supply chain principles", "From needs assessment to the last mile.", ["Start from the needs assessment, not from available stock.", "A pipeline view links supply, lead time and consumption.", "The last mile is often the most costly and fragile part.", "Coordination avoids duplicated or misdirected shipments."]],
      ["Procurement and sourcing", "Buying the right goods at the right time.", ["Define specifications, quantities and delivery dates clearly.", "Compare suppliers on quality, price, capacity and reliability.", "Keep records that withstand audit and donor review.", "Plan for long lead times before a crisis peaks."]],
      ["Warehousing and inventory", "Keeping stock accurate and usable.", ["Use first-expiry-first-out for time-sensitive items.", "Maintain stock cards and reconcile them with physical counts.", "Store goods off the floor, protected from moisture and pests.", "Label and segregate donations and restricted items."]],
      ["Transport and accountability", "Moving goods and proving delivery.", ["Plan routes, fleet capacity, customs and security.", "Track shipments with waybills and delivery confirmations.", "Report discrepancies immediately and investigate causes.", "Share delivery information with beneficiaries and partners."]],
    ],
  },
};
