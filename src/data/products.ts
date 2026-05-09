export type Product = {
  id: string;
  name: string;
  category: "infant-purees" | "toddler-meals" | "healthy-snacks" | "nutrition-boosters";
  description: string;
  age: string;
  features: string[];
  weight: string;
  price: number;
  image: string;
};

// Import images
import sweetPotatoImg from "@/assets/product-sweet-potato.jpg";
import appleBananaImg from "@/assets/product-apple-banana.jpg";
import pearOatImg from "@/assets/product-pear-oat.jpg";
import avocadoSpinachImg from "@/assets/product-avocado-spinach.jpg";

export const products: Product[] = [
  // INFANT PUREES
  {
    id: "sweet-potato-puree",
    name: "Sweet Potato Puree",
    category: "infant-purees",
    description: "Smooth vegetable puree designed for infants beginning solid food introduction",
    age: "6+ Months",
    features: [
      "Vitamin A Source",
      "No Artificial Preservatives",
      "Refrigerated Fresh Blend"
    ],
    weight: "120g",
    price: 5.99,
    image: sweetPotatoImg
  },
  {
    id: "carrot-pumpkin-puree",
    name: "Carrot & Pumpkin Puree",
    category: "infant-purees",
    description: "Smooth vegetable blend combining carrots and pumpkin for balanced nutrition",
    age: "6+ Months",
    features: [
      "Vitamin Rich Blend",
      "No Artificial Preservatives",
      "Gentle on Digestion"
    ],
    weight: "120g",
    price: 5.99,
    image: sweetPotatoImg
  },
  {
    id: "apple-banana-puree",
    name: "Apple Banana Puree",
    category: "infant-purees",
    description: "Naturally sweet fruit puree with balanced texture for growing infants",
    age: "6+ Months",
    features: [
      "Fruit-Based Nutrition",
      "Gentle Texture",
      "No Added Sugar"
    ],
    weight: "120g",
    price: 5.99,
    image: appleBananaImg
  },
  {
    id: "pear-oat-puree",
    name: "Pear Oat Puree",
    category: "infant-purees",
    description: "Mild fruit and oat blend designed for balanced infant nutrition",
    age: "7+ Months",
    features: [
      "Oat-Based Blend",
      "Soft Consistency",
      "Parent-Friendly Feeding Option"
    ],
    weight: "120g",
    price: 6.49,
    image: pearOatImg
  },
  {
    id: "avocado-spinach-blend",
    name: "Avocado Spinach Blend",
    category: "infant-purees",
    description: "Vegetable-forward blend supporting healthy flavour introduction",
    age: "8+ Months",
    features: [
      "Green Vegetable Nutrition",
      "Balanced Ingredients",
      "Smooth Feeding Texture"
    ],
    weight: "120g",
    price: 6.99,
    image: avocadoSpinachImg
  },

  // TODDLER MEALS
  {
    id: "vegetable-rice-bowl",
    name: "Vegetable Rice Bowl",
    category: "toddler-meals",
    description: "Balanced rice and vegetable meal for growing toddlers",
    age: "12+ Months",
    features: [
      "Vegetable Rich",
      "Whole Grain Rice",
      "Easy Meal Option"
    ],
    weight: "220g",
    price: 8.49,
    image: sweetPotatoImg
  },
  {
    id: "lentil-veggie-blend",
    name: "Lentil & Veggie Blend",
    category: "toddler-meals",
    description: "Plant-based toddler meal with lentils and mixed vegetables",
    age: "12+ Months",
    features: [
      "Fibre Source",
      "Vegetable-Rich Blend",
      "Easy Meal Option"
    ],
    weight: "220g",
    price: 8.49,
    image: appleBananaImg
  },
  {
    id: "chicken-veggie-pasta",
    name: "Chicken Veggie Pasta",
    category: "toddler-meals",
    description: "Balanced toddler pasta meal with vegetables and protein",
    age: "12+ Months",
    features: [
      "Protein Source",
      "Mild Child-Friendly Flavour",
      "Ready-to-Heat Meal"
    ],
    weight: "220g",
    price: 8.99,
    image: sweetPotatoImg
  },
  {
    id: "quinoa-vegetable-mix",
    name: "Quinoa Vegetable Mix",
    category: "toddler-meals",
    description: "Balanced grain and vegetable meal designed for growing toddlers",
    age: "12+ Months",
    features: [
      "Whole Grain Blend",
      "Parent-Friendly Ingredients",
      "Convenient Mealtime Option"
    ],
    weight: "220g",
    price: 9.49,
    image: pearOatImg
  },
  {
    id: "mild-curry-rice-bowl",
    name: "Mild Curry Rice Bowl",
    category: "toddler-meals",
    description: "Gentle curry-inspired toddler meal with balanced flavours",
    age: "14+ Months",
    features: [
      "Mild Seasoning",
      "Vegetable & Rice Blend",
      "Family-Inspired Meal"
    ],
    weight: "220g",
    price: 9.99,
    image: avocadoSpinachImg
  },

  // HEALTHY SNACKS
  {
    id: "fruit-oat-bites",
    name: "Fruit Oat Bites",
    category: "healthy-snacks",
    description: "Soft oat and fruit snack bites created for growing toddlers and healthy snacking routines",
    age: "12+ Months",
    features: [
      "Oat-Based Snack",
      "Fruit Ingredient Blend",
      "Toddler-Friendly Texture",
      "Convenient On-the-Go Option"
    ],
    weight: "60g",
    price: 5.49,
    image: appleBananaImg
  },
  {
    id: "banana-teething-snacks",
    name: "Banana Teething Snacks",
    category: "healthy-snacks",
    description: "Soft banana-based teething snacks designed for infants learning self-feeding",
    age: "8+ Months",
    features: [
      "Soft Dissolvable Texture",
      "Banana-Based Ingredients",
      "Easy-to-Hold Snack Shape",
      "No Artificial Flavours"
    ],
    weight: "45g",
    price: 4.99,
    image: sweetPotatoImg
  },
  {
    id: "yogurt-fruit-melts",
    name: "Yogurt Fruit Melts",
    category: "healthy-snacks",
    description: "Light yogurt-based melts combined with fruit flavours for toddler snack variety",
    age: "10+ Months",
    features: [
      "Smooth Melt Texture",
      "Fruit & Yogurt Blend",
      "Snackable Bite Size",
      "Parent-Friendly Portioning"
    ],
    weight: "40g",
    price: 5.99,
    image: pearOatImg
  },
  {
    id: "mini-veggie-crackers",
    name: "Mini Veggie Crackers",
    category: "healthy-snacks",
    description: "Light vegetable-based crackers designed for toddlers developing independent eating habits",
    age: "12+ Months",
    features: [
      "Vegetable Ingredient Blend",
      "Crunchy Toddler Texture",
      "Snack Portion Friendly",
      "Easy Lunchbox Addition"
    ],
    weight: "70g",
    price: 6.49,
    image: avocadoSpinachImg
  },
  {
    id: "soft-granola-bites",
    name: "Soft Granola Bites",
    category: "healthy-snacks",
    description: "Soft granola bites perfect for toddler snacking",
    age: "12+ Months",
    features: [
      "Soft Texture",
      "Whole Grain Oats",
      "Natural Sweetness",
      "Easy to Chew"
    ],
    weight: "65g",
    price: 5.99,
    image: pearOatImg
  },

  // NUTRITION BOOSTERS
  {
    id: "iron-rich-blend",
    name: "Iron-Rich Blend",
    category: "nutrition-boosters",
    description: "Nutrient-focused blend designed to support balanced toddler nutrition and healthy meal routines",
    age: "12+ Months",
    features: [
      "Iron Nutrition Support",
      "Easy Smoothie Addition",
      "Parent-Friendly Usage",
      "Convenient Daily Blend"
    ],
    weight: "250g",
    price: 11.99,
    image: sweetPotatoImg
  },
  {
    id: "protein-smoothie-mix",
    name: "Protein Smoothie Mix",
    category: "nutrition-boosters",
    description: "Smooth nutrition mix created for balanced family smoothies and healthy breakfast routines",
    age: "14+ Months",
    features: [
      "Protein-Focused Blend",
      "Smooth Mixing Formula",
      "Breakfast Friendly",
      "Family Nutrition Support"
    ],
    weight: "300g",
    price: 13.99,
    image: appleBananaImg
  },
  {
    id: "healthy-breakfast-mix",
    name: "Healthy Breakfast Mix",
    category: "nutrition-boosters",
    description: "Balanced breakfast blend designed to simplify nutritious family mornings",
    age: "12+ Months",
    features: [
      "Whole Grain Ingredients",
      "Breakfast Nutrition Blend",
      "Quick Preparation Option",
      "Family-Friendly Flavour"
    ],
    weight: "280g",
    price: 10.99,
    image: pearOatImg
  },
  {
    id: "omega-nutrition-blend",
    name: "Omega Nutrition Blend",
    category: "nutrition-boosters",
    description: "Convenient nutrition support blend created for growing toddlers and balanced eating routines",
    age: "14+ Months",
    features: [
      "Omega Nutrition Support",
      "Smooth Texture Blend",
      "Family Nutrition Routine",
      "Easy Daily Use"
    ],
    weight: "250g",
    price: 14.49,
    image: avocadoSpinachImg
  }
];

export const getCategoryProducts = (category: Product["category"]) => {
  return products.filter(p => p.category === category);
};

export const getProductById = (id: string) => {
  return products.find(p => p.id === id);
};
