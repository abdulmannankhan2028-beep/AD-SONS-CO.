export type ServiceArea = {
  name: string;
  note?: string;
};

export const serviceAreas: ServiceArea[] = [
  { name: "Lahore", note: "City-wide plumbing & MEP service" },
  { name: "DHA Lahore", note: "All phases" },
  { name: "Bahria Town Lahore", note: "Residential & commercial" },
  { name: "SQ99 Plaza", note: "Commercial project" },
  { name: "Pearl 1", note: "Commercial project" },
  { name: "Nearby Lahore Areas", note: "Surrounding neighbourhoods" },
];

export const areaNames = serviceAreas.map((a) => a.name);
