import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

interface SubCategoryItem {
  key: string;
  fallback: string;
  link: string;
}

interface CategoryBlock {
  titleKey: string;
  titleFallback: string;
  titleLink: string;
  items: SubCategoryItem[];
}

const categoriesData: CategoryBlock[] = [
  {
    titleKey: "header.mega_menu.others.real_estate.title",
    titleFallback: "Gozgalmaýan emläk",
    titleLink: "others/all/real-estate",
    items: [
      {
        key: "header.mega_menu.others.real_estate.sale",
        fallback: "Kwartir we jaý satuwy",
        link: "others/all/real-estate/sale",
      },
      {
        key: "header.mega_menu.others.real_estate.rent_room",
        fallback: "Otag, kwartira kärendesi",
        link: "others/all/real-estate/rent-room",
      },
      {
        key: "header.mega_menu.others.real_estate.rent_office",
        fallback: "Ofis kärendesi",
        link: "others/all/real-estate/rent-office",
      },
      {
        key: "header.mega_menu.others.real_estate.demand_rent",
        fallback: "Otag kärendesine isleg",
        link: "others/all/real-estate/demand-rent",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.phones.title",
    titleFallback: "Telefonlar",
    titleLink: "others/all/phones",
    items: [
      {
        key: "header.mega_menu.others.phones.phones",
        fallback: "Telefonlar",
        link: "others/all/phones/mobile",
      },
      {
        key: "header.mega_menu.others.phones.landline",
        fallback: "Stasionar telefonlar",
        link: "others/all/phones/landline",
      },
      {
        key: "header.mega_menu.others.phones.smart_watches",
        fallback: "Akylly sagatlar we bilezikler",
        link: "others/all/phones/smart-watches",
      },
      {
        key: "header.mega_menu.others.phones.accessories",
        fallback: "Aksesuarlar",
        link: "others/all/phones/accessories",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.jobs.title",
    titleFallback: "Iş",
    titleLink: "others/all/jobs",
    items: [
      {
        key: "header.mega_menu.others.jobs.vacancies",
        fallback: "Wakansiýalar",
        link: "others/all/jobs/vacancies",
      },
      {
        key: "header.mega_menu.others.jobs.resumes",
        fallback: "Rezýumeler",
        link: "others/all/jobs/resumes",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.services_list.title",
    titleFallback: "Hyzmatlar",
    titleLink: "others/all/services",
    items: [
      {
        key: "header.mega_menu.others.services_list.appliances",
        fallback: "Öý enjamlaryny remont",
        link: "others/all/services/appliances",
      },
      {
        key: "header.mega_menu.others.services_list.computer",
        fallback: "Kompýuter hyzmatlary",
        link: "others/all/services/computer",
      },
      {
        key: "header.mega_menu.others.services_list.realtor",
        fallback: "Riýeltor hyzmatlary",
        link: "others/all/services/realtor",
      },
      {
        key: "header.mega_menu.others.services_list.food",
        fallback: "Iýmit önümleri",
        link: "others/all/services/food",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.appliances.title",
    titleFallback: "Öý enjamlary",
    titleLink: "others/all/appliances",
    items: [
      {
        key: "header.mega_menu.others.appliances.refrigerators",
        fallback: "Sowadyjylar we doňdurylar",
        link: "others/all/appliances/refrigerators",
      },
      {
        key: "header.mega_menu.others.appliances.conditioners",
        fallback: "Kondisionerler we wentilýatorlar",
        link: "others/all/appliances/conditioners",
      },
      {
        key: "header.mega_menu.others.appliances.coolers",
        fallback: "Kulerler we suw süzgüçleri",
        link: "others/all/appliances/coolers",
      },
      {
        key: "header.mega_menu.others.appliances.heaters",
        fallback: "Ýylytyjy enjamlary",
        link: "others/all/appliances/heaters",
      },
    ],
  },

  {
    titleKey: "header.mega_menu.others.children.title",
    titleFallback: "Çaga önümleri",
    titleLink: "others/all/children",
    items: [
      {
        key: "header.mega_menu.others.children.clothes",
        fallback: "Eşikler",
        link: "others/all/children/clothes",
      },
      {
        key: "header.mega_menu.others.children.toys",
        fallback: "Oýunjaklar",
        link: "others/all/children/toys",
      },
      {
        key: "header.mega_menu.others.children.strollers",
        fallback: "Araba we ýöreýjiler",
        link: "others/all/children/strollers",
      },
      {
        key: "header.mega_menu.others.children.furniture",
        fallback: "Çaga mebelleri",
        link: "others/all/children/furniture",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.womens.title",
    titleFallback: "Aýal-gyz eşikleri",
    titleLink: "others/all/womens",
    items: [
      {
        key: "header.mega_menu.others.womens.shoes",
        fallback: "Aýakgap",
        link: "others/all/womens/shoes",
      },
      {
        key: "header.mega_menu.others.womens.fabrics",
        fallback: "Matalar",
        link: "others/all/womens/fabrics",
      },
      {
        key: "header.mega_menu.others.womens.jewelry",
        fallback: "Şaý-sepler",
        link: "others/all/womens/jewelry",
      },
      {
        key: "header.mega_menu.others.womens.dresses",
        fallback: "Köýnekler",
        link: "others/all/womens/dresses",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.mens.title",
    titleFallback: "Erkek eşikleri",
    titleLink: "others/all/mens",
    items: [
      {
        key: "header.mega_menu.others.mens.shoes",
        fallback: "Aýakgap",
        link: "others/all/mens/shoes",
      },
      {
        key: "header.mega_menu.others.mens.t_shirts",
        fallback: "Futbolkalar we maýkalar",
        link: "others/all/mens/t-shirts",
      },
      {
        key: "header.mega_menu.others.mens.jackets",
        fallback: "Kurtkalar, pijaklar we palto",
        link: "others/all/mens/jackets",
      },
      {
        key: "header.mega_menu.others.mens.watches",
        fallback: "Sagatlar we aksesuarlar",
        link: "others/all/mens/watches",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.home_office.title",
    titleFallback: "Öý we ofis üçün",
    titleLink: "others/all/home-office",
    items: [
      {
        key: "header.mega_menu.others.home_office.dishes",
        fallback: "Gap-gaç we aşhana enjamlary",
        link: "others/all/home-office/dishes",
      },
      {
        key: "header.mega_menu.others.home_office.lighting",
        fallback: "Yşyklandyryş we lýustra",
        link: "others/all/home-office/lighting",
      },
      {
        key: "header.mega_menu.others.home_office.furniture",
        fallback: "Mebel we içerki bezeg",
        link: "others/all/home-office/furniture",
      },
      {
        key: "header.mega_menu.others.home_office.carpets",
        fallback: "Halylar we tekstil",
        link: "others/all/home-office/carpets",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.electronics.title",
    titleFallback: "Elektronika",
    titleLink: "others/all/electronics",
    items: [
      {
        key: "header.mega_menu.others.electronics.tv",
        fallback: "Telewizorlar",
        link: "others/all/electronics/tv",
      },
      {
        key: "header.mega_menu.others.electronics.home_cinema",
        fallback: "Öý kinoteatrlary",
        link: "others/all/electronics/home-cinema",
      },
      {
        key: "header.mega_menu.others.electronics.satellite",
        fallback: "Hemra antennalary we pristawkalar",
        link: "others/all/electronics/satellite",
      },
      {
        key: "header.mega_menu.others.electronics.speakers",
        fallback: "Kolonkalar we sabwuferler",
        link: "others/all/electronics/speakers",
      },
    ],
  },

  {
    titleKey: "header.mega_menu.others.photo_video.title",
    titleFallback: "Foto we wideo",
    titleLink: "others/all/photo-video",
    items: [
      {
        key: "header.mega_menu.others.photo_video.cameras",
        fallback: "Fotoaparatlar",
        link: "others/all/photo-video/cameras",
      },
      {
        key: "header.mega_menu.others.photo_video.video_cameras",
        fallback: "Wideokameralar",
        link: "others/all/photo-video/video-cameras",
      },
      {
        key: "header.mega_menu.others.photo_video.surveillance",
        fallback: "Wideogözegçilik",
        link: "others/all/photo-video/surveillance",
      },
      {
        key: "header.mega_menu.others.photo_video.tripods",
        fallback: "Ştapler we stabilizatorlar",
        link: "others/all/photo-video/tripods",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.pets.title",
    titleFallback: "Öý haýwanlary",
    titleLink: "others/all/pets",
    items: [
      {
        key: "header.mega_menu.others.pets.birds",
        fallback: "Guşlar",
        link: "others/all/pets/birds",
      },
      {
        key: "header.mega_menu.others.pets.dogs",
        fallback: "Itler",
        link: "others/all/pets/dogs",
      },
      {
        key: "header.mega_menu.others.pets.cats",
        fallback: "Pişikler",
        link: "others/all/pets/cats",
      },
      {
        key: "header.mega_menu.others.pets.products",
        fallback: "Haýwanlar üçin önümler",
        link: "others/all/pets/products",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.computers.title",
    titleFallback: "Kompýuter tehnikasy",
    titleLink: "others/all/computers",
    items: [
      {
        key: "header.mega_menu.others.computers.laptops",
        fallback: "Notbuklar",
        link: "others/all/computers/laptops",
      },
      {
        key: "header.mega_menu.others.computers.computers",
        fallback: "Kompýuterler",
        link: "others/all/computers/desktops",
      },
      {
        key: "header.mega_menu.others.computers.monitors",
        fallback: "Monitorlar",
        link: "others/all/computers/monitors",
      },
      {
        key: "header.mega_menu.others.computers.keyboard",
        fallback: "Klawiatura we syçan",
        link: "others/all/computers/accessories",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.sports.title",
    titleFallback: "Sport we dynç alyş",
    titleLink: "others/all/sports",
    items: [
      {
        key: "header.mega_menu.others.sports.sports_goods",
        fallback: "Sport önümleri",
        link: "others/all/sports/goods",
      },
      {
        key: "header.mega_menu.others.sports.music",
        fallback: "Saz we gurallar",
        link: "others/all/sports/music",
      },
      {
        key: "header.mega_menu.others.sports.equipment",
        fallback: "Sport enjamlary",
        link: "others/all/sports/equipment",
      },
      {
        key: "header.mega_menu.others.sports.bicycles",
        fallback: "Welosipedler, samokatlar",
        link: "others/all/sports/bicycles",
      },
    ],
  },
  {
    titleKey: "header.mega_menu.others.lost_found.title",
    titleFallback: "Lost & Found",
    titleLink: "others/all/lost-found",
    items: [
      {
        key: "header.mega_menu.others.lost_found.lost",
        fallback: "Lost Items",
        link: "others/all/lost-found/lost",
      },
      {
        key: "header.mega_menu.others.lost_found.found",
        fallback: "Found Items",
        link: "others/all/lost-found/found",
      },
    ],
  },
];

const OthersMegaMenu: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-3xl max-h-87.5 overflow-y-scroll scrollbar-none p-4 grid grid-cols-5 gap-3">
      {categoriesData.map((block, idx) => (
        <div key={idx} className="flex flex-col gap-1.5">
          <Link
            to={block.titleLink}
            className="font-semibold text-sm line-clamp-2 hover:text-primary transition-all duration-300"
          >
            {t(block.titleKey, block.titleFallback)}
          </Link>

          <div className="flex flex-col gap-1">
            {block.items.map((subItem, subIdx) => (
              <Link
                key={subIdx}
                to={subItem.link}
                className="text-xs line-clamp-2 font-medium hover:text-primary  transition duration-150 leading-relaxed"
              >
                {t(subItem.key, subItem.fallback)}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OthersMegaMenu;
