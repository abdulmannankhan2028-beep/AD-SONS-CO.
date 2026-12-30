/**
 * Genuine, openly licensed reference photographs sourced from Wikimedia Commons.
 * These are illustrative images only and must not be represented as AD Sons project photographs.
 * The website links the original source and attribution for each image.
 */
export type IllustrativePhoto = {
  url: string;
  title: string;
  credit: string;
  source: string;
  license: string;
  licenseUrl: string;
  description: string;
};

export const illustrativePhotos = {
  hvacVentilation: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Layout_and_installation_of_ducts_for_the_motor_fans_located_in_the_mechanical_room_of_a_ventilation_facility_in_Queens._%28CS179%2C_02-13-2019%29_%2833228414918%29.jpg/960px-Layout_and_installation_of_ducts_for_the_motor_fans_located_in_the_mechanical_room_of_a_ventilation_facility_in_Queens._%28CS179%2C_02-13-2019%29_%2833228414918%29.jpg",
    title: "HVAC ventilation equipment and duct fans",
    credit: "MTA Capital Construction Mega Projects — CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Layout_and_installation_of_ducts_for_the_motor_fans_located_in_the_mechanical_room_of_a_ventilation_facility_in_Queens._(CS179,_02-13-2019)_(33228414918).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    description: "Real photograph of mechanical ventilation ductwork. Representative reference image; not an AD Sons project photo.",
  },
  ducting: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Ventilation_ductwork_in_a_mechanical_room_of_a_power_sub-station._%28CS179%2C_1-23-2019%29_%2833031023038%29.jpg/960px-Ventilation_ductwork_in_a_mechanical_room_of_a_power_sub-station._%28CS179%2C_1-23-2019%29_%2833031023038%29.jpg",
    title: "Ventilation ductwork in a mechanical room",
    credit: "MTA Capital Construction Mega Projects — CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Ventilation_ductwork_in_a_mechanical_room_of_a_power_sub-station._(CS179,_1-23-2019)_(33031023038).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    description: "Real photograph of ductwork. Representative reference image; not an AD Sons project photo.",
  },
  mechanicalPipework: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Plumbing_pipes.jpg/960px-Plumbing_pipes.jpg",
    title: "Building plumbing pipes",
    credit: "Jesuririme — CC0 1.0",
    source: "https://commons.wikimedia.org/wiki/File:Plumbing_pipes.jpg",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    description: "Real photograph of building pipes. Representative reference image; not an AD Sons project photo.",
  },
  plantRoom: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Mechanical_room.jpg/960px-Mechanical_room.jpg",
    title: "Mechanical plant room",
    credit: "P199 — CC BY 2.5",
    source: "https://commons.wikimedia.org/wiki/File:Mechanical_room.jpg",
    license: "CC BY 2.5",
    licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
    description: "Real photograph of a mechanical plant room. Representative reference image; not an AD Sons project photo.",
  },
  powerDistribution: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/IndustrialSwitchgear.JPG/960px-IndustrialSwitchgear.JPG",
    title: "Industrial switchgear",
    credit: "Mainstreetmark — Public domain dedication",
    source: "https://commons.wikimedia.org/wiki/File:IndustrialSwitchgear.JPG",
    license: "Public domain dedication",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:IndustrialSwitchgear.JPG",
    description: "Real photograph of industrial switchgear. Representative reference image; not an AD Sons project photo.",
  },
  lightingWiring: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/How_to_wire_ceiling_light_fixture.JPG/960px-How_to_wire_ceiling_light_fixture.JPG",
    title: "Ceiling light wiring",
    credit: "Dmitry G — CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:How_to_wire_ceiling_light_fixture.JPG",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    description: "Real photograph showing ceiling-light wiring. Representative reference image; not an AD Sons project photo.",
  },
  cableContainment: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Layout_and_installation_of_cable_trays_and_ground_wires_in_a_power_sub-station_located_in_Queens._%28CS179%2C10-09-18%29_%2844548766134%29.jpg/960px-Layout_and_installation_of_cable_trays_and_ground_wires_in_a_power_sub-station_located_in_Queens._%28CS179%2C10-09-18%29_%2844548766134%29.jpg",
    title: "Cable trays and grounding wires",
    credit: "MTA Capital Construction Mega Projects — CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Layout_and_installation_of_cable_trays_and_ground_wires_in_a_power_sub-station_located_in_Queens._(CS179,10-09-18)_(44548766134).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    description: "Real photograph of cable trays and ground wires. Representative reference image; not an AD Sons project photo.",
  },
  electricalMaintenance: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Installation_of_power_feed_cables_from_an_electrical_panel_in_a_substation_in_Queens._%28CS179%2C_07-02-18%29_%2843191424322%29.jpg/960px-Installation_of_power_feed_cables_from_an_electrical_panel_in_a_substation_in_Queens._%28CS179%2C_07-02-18%29_%2843191424322%29.jpg",
    title: "Power-feed cable installation",
    credit: "MTA Capital Construction Mega Projects — CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Installation_of_power_feed_cables_from_an_electrical_panel_in_a_substation_in_Queens._(CS179,_07-02-18)_(43191424322).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    description: "Real photograph of power-feed cable installation. Representative reference image; not an AD Sons project photo.",
  },
  homeSinkRepair: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Plumber_under_kitchen_sink.jpg/960px-Plumber_under_kitchen_sink.jpg",
    title: "Under-sink pipe repair",
    credit: "MoToMo — CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Plumber_under_kitchen_sink.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    description: "Real photograph of a person repairing a pipe under a sink. Reference image; not an AD Sons job.",
  },
  toiletRepair: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Toilet_leak_repair.jpg/960px-Toilet_leak_repair.jpg",
    title: "Toilet leak repair",
    credit: "Plumberondemand — CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Toilet_leak_repair.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    description: "Real photograph of a plumber repairing a toilet leak. Reference image; not an AD Sons job.",
  },
  kitchenTrap: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Leaking_PVC_Pipe_Under_Sink_-_P_Trap_%2852842956605%29.jpg/960px-Leaking_PVC_Pipe_Under_Sink_-_P_Trap_%2852842956605%29.jpg",
    title: "Leaking under-sink P-trap",
    credit: "Tony Webster — CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Leaking_PVC_Pipe_Under_Sink_-_P_Trap_(52842956605).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    description: "Real photograph of a leaking PVC pipe under a sink. Reference image; not an AD Sons job.",
  },
} satisfies Record<string, IllustrativePhoto>;

export const illustrativePhotoCredits: IllustrativePhoto[] = Object.values(illustrativePhotos);
