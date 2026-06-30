export interface TestimonialItem {
  id: string;
  name: string;
  role?: string;
  rating: number;
  review: string;
  avatar?: string;
}

export const HERO_TESTIMONIAL: TestimonialItem = {
  id: "hero-t1",
  name: "Ronnie Hamill",
  rating: 5,
  review: "I can't express how thrilled I am with my new natural plants! They bring such a fresh and vibrant energy to my home.",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80",
};

export const REVIEWS_DATA: TestimonialItem[] = [
  {
    id: "rev1",
    name: "Shelly Russel",
    rating: 5,
    review: "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=80",
  },
  {
    id: "rev2",
    name: "Lula Rolfson",
    rating: 5,
    review: "Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&q=80",
  },
  {
    id: "rev3",
    name: "Carol Huels",
    rating: 5,
    review: "It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&fit=crop&q=80",
  },
];
