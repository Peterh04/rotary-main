// News page content. Swap for API/CMS data later. `slug` is used for links like /news#slug.
import sotiusSsegewa from "../assets/sotius_ssegewa.png";
import Water from "../assets/water.png";
import NewBorn from "../assets/new_born.png";
import Bed from "../assets/bed.png";
import Exam from "../assets/exam.png";
import Bulletin1 from "../assets/bulletin1.jpg";
import Bulletin2 from "../assets/bulletin2.jpg";
import bulletin3 from "../assets/bulletin3.jpg";


export const newsIntro = {
  eyebrow: "What’s new",
  title: "News",
  text: "Stories, events and updates from the club.",
};

export const newsCategories = [
  "All",
  "Club",
  "Health",
  "Education",
  "Water & sanitation",
];

export const allNews = [
  {
    slug: "president-installation-2026",
    category: "Club",
    date: "9 June 2026",
    title: "Sotius Ssegawa installed as 42nd president",
    image: Bulletin1,
    imageAlt: "Club members gathered together",
    page: 4,
  },
  {
    slug: "six-city-schools-clean-water",
    category: "Water & sanitation",
    date: "Rotary year 2026/27",
    title: "Six city schools to get clean water",
    image: Bulletin2,
    imageAlt: "A volunteer planting saplings",
    page: 4,
  },
  { slug: 'newborn-unit-equipment', category: 'Health', date: '19 December 2025', title: 'New equipment for the newborn unit', image: bulletin3, imageAlt: 'Volunteers on a project day', page : 4,},
];
