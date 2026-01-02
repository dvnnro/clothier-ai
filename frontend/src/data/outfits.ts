// Location: src/data/outfits.ts

export interface OutfitImage {
  src: string;
  name: string;
}

export interface OutfitRecommendation {
  title: string;
  description: string;
  positiveFeedback: string;
  keyTraits: string;
  tips: string[];
  avoid: string[];
  images: OutfitImage[];
}

export const outfitData: Record<string, OutfitRecommendation> = {
  // 1. INVERTED TRIANGLE
  "Segitiga Terbalik (Inverted Triangle)": {
    title: "Inverted Triangle Shape",
    description: "Shoulders are broader than hips.",
    positiveFeedback:
      "Your body looks incredibly athletic and strong! This shape is fantastic for highlighting your long, beautiful legs. With a few styling tricks, you can look stunning and well-proportioned.",
    keyTraits: "Broad Shoulders, Narrow Hips",
    tips: [
      "V-neck / Mock Neck",
      "Wide-leg / Loose Pants",
      "Dark Colors on Top",
    ],
    avoid: ["Thick shoulder pads", "Tight skinny jeans"],
    images: [
      // --- WOMEN (1-3) ---
      { src: "/outfits/inverted/1.jpg", name: "V-Neck & A-Line Skirt" },
      { src: "/outfits/inverted/2.jpg", name: "Wrap Top & Culottes" },
      { src: "/outfits/inverted/3.jpg", name: "Relaxed Cardigan Look" },
      // --- MEN (4-6) ---
      { src: "/outfits/inverted/4.jpg", name: "Men: Mock Neck & Wide Pants" },
      { src: "/outfits/inverted/5.jpg", name: "Men: Cardigan & Loose Jeans" },
      { src: "/outfits/inverted/6.jpg", name: "Men: Open Shirt & Chinos" },
    ],
  },

  // 2. PEAR / TRIANGLE
  "Segitiga (Pear)": {
    title: "Pear / Triangle Shape",
    description: "Hips are wider than shoulders.",
    positiveFeedback:
      "You have a solid and natural foundation! This body type is excellent for playing with layers and structure on top to create a commanding yet relaxed vibe.",
    keyTraits: "Wide Hips, Narrow Shoulders",
    tips: [
      "Layering / Structured Jackets",
      "Bright Colors on Top",
      "Straight Cut Pants",
    ],
    avoid: ["Tight pants on thighs", "Plain tops"],
    images: [
      // --- WOMEN (1-3) ---
      { src: "/outfits/pear/1.jpg", name: "Ruffle Top Chic" },
      { src: "/outfits/pear/2.jpg", name: "Floral Blouse Look" },
      { src: "/outfits/pear/3.jpg", name: "Boat Neck Casual" },
      // --- MEN (4-6) ---
      { src: "/outfits/pear/4.jpg", name: "Men: Structured Overshirt" },
      { src: "/outfits/pear/5.jpg", name: "Men: Hoodie Layering" },
      { src: "/outfits/pear/6.jpg", name: "Men: Blazer & Tapered Pants" },
    ],
  },

  // 3. RECTANGLE
  "Persegi Panjang (Rectangle)": {
    title: "Rectangle Shape Body",
    description: "Shoulders, waist, and hips are aligned.",
    positiveFeedback:
      "You have balanced and flexible proportions! Your body is like a blank canvas that is easy to style. It's perfect for streetwear styles that play with volume.",
    keyTraits: "Shoulders & Hips Aligned, Straight",
    tips: ["Heavy Layering", "Oversized Style", "Cargo / Voluminous Pants"],
    avoid: ["Shapeless tight clothes", "Plain monochrome without texture"],
    images: [
      // --- WOMEN (1-3) ---
      { src: "/outfits/rectangle/1.jpg", name: "Belted Midi Dress" },
      { src: "/outfits/rectangle/2.jpg", name: "Peplum Elegance" },
      { src: "/outfits/rectangle/3.jpg", name: "High Waist Cargo" },
      // --- MEN (4-6) ---
      { src: "/outfits/rectangle/4.jpg", name: "Men: Varsity & Cargo" },
      { src: "/outfits/rectangle/5.jpg", name: "Men: Sweater Vest Layering" },
      { src: "/outfits/rectangle/6.jpg", name: "Men: Boxy Tee & Wide Pants" },
    ],
  },
};
