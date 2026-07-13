export interface ProjectStat {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  name: string;
  address: string;
  phone: string;
  url?: string;
  stats: ProjectStat[];
  desc: string;
}

export interface CityData {
  desc: string;
  address?: string;
  phone?: string;
  stats?: ProjectStat[];
  projects: Project[];
}

export const cityData: Record<string, CityData> = {
  lucknow: {
    desc: "An exclusive residential community is taking shape in Lucknow, thoughtfully crafted to bring families and multiple generations together in a harmonious living environment.",
    address: "1012 Regus 10th floor Levana Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow 226016 UP",
    phone: "+91 88829 88847",
    projects: [],
  },
  ayodhya: {
    desc: "An exclusive residential community is taking shape in Ayodhya, thoughtfully crafted to bring families and multiple generations together in a harmonious living environment.",
    projects: [
      {
        id: "veda",
        name: "Veda",
        address: "Gata No. 228, 229 and 230, Kudha Keshavpur, 14-Kosi Parikrama Marg, Darshan Nagar, Ayodhya",
        phone: "+91 88829 88847",
        url: "https://darkorchid-marten-538695.hostingersite.com/veda/",
        stats: [
          { label: "Acres Thoughtfully Designed", value: "5.34" },
          { label: "Luxurious Residences", value: "104" },
          { label: "Family Friendly Amenities", value: "30+" },
          { label: "Sq. Ft. Lush Green Landscapes", value: "30,700" },
        ],
        desc: "An exclusive residential community is taking shape in Ayodhya, thoughtfully crafted to bring families and multiple generations together in a harmonious living environment.",
      },
    ],
  },
  bareilly: {
    desc: "An exclusive residential community is taking shape in Bareilly, thoughtfully crafted to bring families and multiple generations together in a harmonious living environment. Surrounded by lush green landscapes, expansive open spaces, and modern lifestyle amenities, the development is designed to offer a perfect balance of comfort, connectivity, and serenity.",
    projects: [
      {
        id: "amara-villas",
        name: "Amara Villas",
        address: "Site Office: Near Bada Bypass, Pilibhit Road, Bareilly, Uttar Pradesh - 243001",
        phone: "+91 99115 55509",
        url: "https://darkorchid-marten-538695.hostingersite.com/",
        stats: [
          { label: "Acres Thoughtfully Designed", value: "5.34" },
          { label: "Luxurious Residences", value: "104" },
          { label: "Family Friendly Amenities", value: "30+" },
          { label: "Sq. Ft. Lush Green Landscapes", value: "30,700" },
        ],
        desc: "Amara Villas — an exclusive residential community in Bareilly, thoughtfully crafted for families across generations.",
      },
      {
        id: "avenue",
        name: "Avenue",
        address: "Site Office: Near Bada Bypass, Pilibhit Road, Bareilly, Uttar Pradesh - 243001",
        phone: "+91 99115 55509",
        url: "https://darkorchid-marten-538695.hostingersite.com/avenue/",
        stats: [
          { label: "Acres Thoughtfully Designed", value: "5.34" },
          { label: "Luxurious Residences", value: "104" },
          { label: "Family Friendly Amenities", value: "30+" },
          { label: "Sq. Ft. Lush Green Landscapes", value: "30,700" },
        ],
        desc: "Avenue — a thoughtfully designed residential destination in Bareilly with lush landscapes and modern amenities.",
      },
      {
        id: "the-residence",
        name: "The Residence",
        address: "Site Office: Near Bada Bypass, Pilibhit Road, Bareilly, Uttar Pradesh - 243001",
        phone: "+91 99115 55509",
        url: "https://darkorchid-marten-538695.hostingersite.com/the-residence/",
        stats: [
          { label: "Acres Thoughtfully Designed", value: "5.34" },
          { label: "Luxurious Residences", value: "104" },
          { label: "Family Friendly Amenities", value: "30+" },
          { label: "Sq. Ft. Lush Green Landscapes", value: "30,700" },
        ],
        desc: "The Residence — luxurious living in Bareilly, designed for comfort, connectivity, and serenity.",
      },
    ],
  },
  ghaziabad: {
    desc: "An exclusive residential community is taking shape in Ghaziabad, thoughtfully crafted to bring families and multiple generations together in a harmonious living environment.",
    address: "Gulshan One29 Plot No C3 & E1, Noida-Greater Noida Expy, Sector 129, Noida, Uttar Pradesh 201304",
    phone: "+91 88829 88847",
    projects: [],
  },
};
