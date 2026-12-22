import { photos, type Photo } from "./photos";

// TODO: add before and after slider when Kobe sends a matching pair

export type GalleryItem = Photo & { caption: string };

export const gallery: GalleryItem[] = [
  { ...photos.tucsonSeat, caption: "Hyundai Tucson, driver seat" },
  { ...photos.tucsonCarpet, caption: "Hyundai Tucson, rear carpet" },
  { ...photos.teslaConsole, caption: "Tesla, console and cup holders" },
  { ...photos.mazda, caption: "White Mazda, rear corner" },
  { ...photos.volkswagen, caption: "Black Volkswagen, after dark" },
  { ...photos.cleanWheel, caption: "Silver alloy wheel" },
  { ...photos.tucsonDoor, caption: "Hyundai Tucson, door panel" },
];

const reel = (id: string) => `https://www.instagram.com/kobesdetailsmd/reel/${id}/`;

// `wide` is how much wider the whole photo is drawn than the tall card that crops it.
export const reels = [
  { photo: photos.wrxCover, car: "Blue Subaru WRX", caption: "This is how it showed up. Watch how it left.", href: reel("Dfm9uPCBXDh"), focus: "50% 50%", wide: 1 },
  { photo: photos.bmwExterior, car: "BMW 330i", caption: "One of his dream cars.", href: reel("Dfz-mEcN6bN"), focus: "24% 100%", wide: 2.14 },
  { photo: photos.tucsonSeat, car: "Hyundai Tucson", caption: "Can you detail my car? Of course.", href: reel("DdwGSPjx2ws"), focus: "78% 50%", wide: 1.42 },
  { photo: photos.mazda, car: "White Mazda", caption: "Back to life.", href: reel("Ddb2iddh_lp"), focus: "40% 50%", wide: 1.34 },
];
