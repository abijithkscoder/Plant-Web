import image1 from "../assets/images/image1.png";
import image3 from "../assets/images/image3.png";
import image4 from "../assets/images/image4.png";
import image5 from "../assets/images/image5.png";
import image6 from "../assets/images/image6.png";
import image7 from "../assets/images/image7.png";
import image8 from "../assets/images/image8.png";

export interface PlantItem {
  id: string;
  name: string;
  scientificName?: string;
  description: string;
  price: string; // Formatting like "Rs. 300/-" to match Figma exactly
  image: string;
  rating: number;
}

// 6 Top Selling Plants matching Figma exactly
export const TOP_SELLING_PLANTS: PlantItem[] = [
  {
    id: "top1",
    name: "Aglaonema plant",
    description: "The Aglaonema plant, commonly known as Chinese Evergreen, is known for its attractive foliage and ease of care.",
    price: "Rs. 300/-",
    image: image1,
    rating: 4.8,
  },
  {
    id: "top2",
    name: "Plantain Lilies",
    description: "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes,",
    price: "Rs. 380/-",
    image: image3,
    rating: 4.7,
  },
  {
    id: "top3",
    name: "Cactus",
    description: "It is known for their ability to thrive in arid environments",
    price: "Rs. 259/-",
    image: image8,
    rating: 4.5,
  },
  {
    id: "top4",
    name: "Swiss cheese Plant",
    description: "It is a popular tropical houseplant known for its distinctive, perforated leaves",
    price: "Rs. 400/-",
    image: image6,
    rating: 4.9,
  },
  {
    id: "top5",
    name: "Sansevieria plant",
    description: "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
    price: "Rs. 450/-",
    image: image4,
    rating: 4.6,
  },
  {
    id: "top6",
    name: "Agave plant",
    description: "The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.",
    price: "Rs. 359/-",
    image: image5,
    rating: 4.8,
  },
];

// Trendy Desk decoration items matching Figma
export interface TrendyItem {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
}

export const TRENDY_PLANTS: TrendyItem[] = [
  {
    id: "trendy1",
    title: "For Your Desks Decorations",
    description: "I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!",
    price: "Rs. 599/-",
    image: image3,
  },
  {
    id: "trendy2",
    title: "For Your Desks Decorations",
    description: "The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming.",
    price: "Rs. 399/-",
    image: image7,
  },
];
