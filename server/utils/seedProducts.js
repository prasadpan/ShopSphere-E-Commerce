const fs = require("fs");
const path = require("path");
const Product = require("../models/Product");
const Category = require("../models/Category");

const ARTIFACT_IMAGES = [
  ["sports_cricket_bat_1796839590800.jpg", "sports-cricket-bat.jpg"],
  ["sports_cricket_ball_1796839604104.jpg", "sports-cricket-ball.jpg"],
  ["sports_football_1796839615087.jpg", "sports-football.jpg"],
  ["sports_badminton_racket_1796839625296.jpg", "sports-badminton-racket.jpg"],
  ["sports_shuttlecock_1796839639493.jpg", "sports-shuttlecock.jpg"],
  ["sports_yoga_mat_1796839593679.jpg", "sports-yoga-mat.jpg"],
  ["sports_dumbbell_1796839605557.jpg", "sports-dumbbell.jpg"],
  ["sports_skipping_rope_1796839624622.jpg", "sports-skipping-rope.jpg"],
  ["sports_gym_bag_1796839635652.jpg", "sports-gym-bag.jpg"],
  ["sports_jersey_1796839645583.jpg", "sports-jersey.jpg"],
  ["washing_machine_white_tinted_door_1796839927258.jpg", "wm-front-white.jpg"],
  ["washing_machine_silver_chrome_led_1796839938213.jpg", "wm-front-silver.jpg"],
  ["silver_topload_washer_1796839928000.jpg", "wm-top-silver.jpg"],
];

const ensureSportsImages = () => {
  const uploadsDir = path.join(__dirname, "../uploads");
  const artifactDir =
    "C:\\Users\\dell\\.gemini\\antigravity\\brain\\8077a82d-2885-42e2-bcf7-aa0851ab620c";

  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  for (const [srcName, destName] of ARTIFACT_IMAGES) {
    const srcPath = path.join(artifactDir, srcName);
    const destPath = path.join(uploadsDir, destName);
    if (!fs.existsSync(destPath) && fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
};

const defaultCategories = [
  {
    name: "Fashion",
    description: "Clothing, t-shirts, shirts, and jeans",
    subcategories: ["US Polo T-Shirt", "Shirts", "Jeans"],
  },
  {
    name: "Footwear",
    description: "Sneakers, sports shoes, and casual footwear",
    subcategories: ["Puma Shoe", "Running Sneakers"],
  },
  {
    name: "Accessories",
    description: "Everyday fashion accessories",
    subcategories: ["Leather Wallet", "Sunglasses", "Backpack"],
  },
  {
    name: "Sports",
    description: "Cricket, football, badminton, and fitness gear",
    subcategories: ["Cricket", "Football", "Badminton", "Fitness", "Sports Gear"],
  },
  {
    name: "Washing Machines",
    description: "Front load, top load, and semi-automatic washing machines",
    subcategories: ["Front Load", "Top Load", "Semi-Automatic"],
  },
];

const sampleProducts = [
  // Fashion
  {
    name: "US Polo T-Shirt",
    description: "Soft 100% combed cotton breathable US Polo t-shirt in classic navy blue.",
    price: 999,
    category: "Fashion",
    subCategory: "US Polo T-Shirt",
    stock: 50,
    image: "http://localhost:5000/uploads/polo-shirt.jpg",
  },
  {
    name: "Classic Denim Shirt",
    description: "Stylish slim-fit washed blue denim shirt perfect for casual everyday wear.",
    price: 1899,
    category: "Fashion",
    subCategory: "Shirts",
    stock: 22,
    image: "http://localhost:5000/uploads/denim-jacket.jpg",
  },
  {
    name: "Casual Fleece Hoodie",
    description: "Warm fleece pullover hoodie with front kangaroo pocket and adjustable hood.",
    price: 1499,
    category: "Fashion",
    subCategory: "Shirts",
    stock: 28,
    image: "http://localhost:5000/uploads/hoodie.jpg",
  },
  {
    name: "Slim Fit Denim Jeans",
    description: "Comfortable stretch-cotton slim fit jeans suitable for daily and casual outings.",
    price: 1599,
    category: "Fashion",
    subCategory: "Jeans",
    stock: 35,
    image: "http://localhost:5000/uploads/chinos.jpg",
  },

  // Footwear
  {
    name: "Puma Shoe",
    description: "Lightweight breathable Puma sports and running shoe built for all-day comfort.",
    price: 2999,
    category: "Footwear",
    subCategory: "Puma Shoe",
    stock: 25,
    image: "http://localhost:5000/uploads/sneakers.jpg",
  },
  {
    name: "Running Sneakers",
    description: "Cushioned white and cobalt blue running sneakers for daily training and walks.",
    price: 1999,
    category: "Footwear",
    subCategory: "Running Sneakers",
    stock: 30,
    image: "http://localhost:5000/uploads/sneakers.jpg",
  },

  // Accessories
  {
    name: "Minimalist Backpack",
    description: "Durable water-resistant everyday laptop backpack with spacious compartments.",
    price: 1499,
    category: "Accessories",
    subCategory: "Backpack",
    stock: 20,
    image: "http://localhost:5000/uploads/backpack.jpg",
  },
  {
    name: "Polarized Sunglasses",
    description: "UV400 protection classic aviator sunglasses with lightweight metal frame.",
    price: 899,
    category: "Accessories",
    subCategory: "Sunglasses",
    stock: 45,
    image: "http://localhost:5000/uploads/sunglasses.jpg",
  },
  {
    name: "Leather Wallet",
    description: "Genuine leather bi-fold wallet with RFID blocking and multiple card slots.",
    price: 699,
    category: "Accessories",
    subCategory: "Leather Wallet",
    stock: 60,
    image: "http://localhost:5000/uploads/wallet.jpg",
  },

  // Sports (10)
  {
    name: "Willow Cricket Bat",
    description: "Polished Kashmir willow wooden cricket bat with ergonomic royal blue grip.",
    price: 2499,
    category: "Sports",
    subCategory: "Cricket",
    stock: 20,
    image: "http://localhost:5000/uploads/sports-cricket-bat.jpg",
  },
  {
    name: "Leather Cricket Ball",
    description: "Match-grade glossy crimson leather cricket ball with hand-stitched white seam.",
    price: 499,
    category: "Sports",
    subCategory: "Cricket",
    stock: 45,
    image: "http://localhost:5000/uploads/sports-cricket-ball.jpg",
  },
  {
    name: "Pro Match Football",
    description: "Durable white and royal blue paneled match football for turf and ground play.",
    price: 1199,
    category: "Sports",
    subCategory: "Football",
    stock: 30,
    image: "http://localhost:5000/uploads/sports-football.jpg",
  },
  {
    name: "Carbon Badminton Racket",
    description: "Lightweight carbon-fiber badminton racket engineered for fast smashes and control.",
    price: 1799,
    category: "Sports",
    subCategory: "Badminton",
    stock: 24,
    image: "http://localhost:5000/uploads/sports-badminton-racket.jpg",
  },
  {
    name: "Feather Shuttlecock Pack",
    description: "Tube of natural white feather shuttlecocks with durable cork bases for consistent flight.",
    price: 599,
    category: "Sports",
    subCategory: "Badminton",
    stock: 40,
    image: "http://localhost:5000/uploads/sports-shuttlecock.jpg",
  },
  {
    name: "Non-Slip Yoga Mat",
    description: "High-density textured navy blue yoga and workout mat with carrying strap.",
    price: 899,
    category: "Sports",
    subCategory: "Fitness",
    stock: 35,
    image: "http://localhost:5000/uploads/sports-yoga-mat.jpg",
  },
  {
    name: "Hex Dumbbell Pair",
    description: "Matte black anti-roll hex fitness dumbbells with knurled metal grip handles.",
    price: 2199,
    category: "Sports",
    subCategory: "Fitness",
    stock: 18,
    image: "http://localhost:5000/uploads/sports-dumbbell.jpg",
  },
  {
    name: "Speed Skipping Rope",
    description: "Tangle-free speed jump rope with ergonomic non-slip handles for cardio workouts.",
    price: 349,
    category: "Sports",
    subCategory: "Fitness",
    stock: 55,
    image: "http://localhost:5000/uploads/sports-skipping-rope.jpg",
  },
  {
    name: "Sports Gym Duffle Bag",
    description: "Spacious black and cobalt blue gym duffle bag with padded shoulder strap.",
    price: 1399,
    category: "Sports",
    subCategory: "Sports Gear",
    stock: 25,
    image: "http://localhost:5000/uploads/sports-gym-bag.jpg",
  },
  {
    name: "Breathable Sports Jersey",
    description: "Quick-dry athletic blue and white mesh sports jersey built for training and matches.",
    price: 799,
    category: "Sports",
    subCategory: "Sports Gear",
    stock: 42,
    image: "http://localhost:5000/uploads/sports-jersey.jpg",
  },

  // Washing Machines (8)
  {
    name: "LG Front Load Inverter 7kg",
    description: "Energy-efficient 7kg front load automatic washing machine with AI direct drive and steam wash.",
    price: 31990,
    category: "Washing Machines",
    subCategory: "Front Load",
    stock: 12,
    image: "http://localhost:5000/uploads/wm-front-white.jpg",
  },
  {
    name: "Samsung EcoBubble 8kg",
    description: "8kg front load washing machine with EcoBubble technology and digital inverter motor.",
    price: 36490,
    category: "Washing Machines",
    subCategory: "Front Load",
    stock: 10,
    image: "http://localhost:5000/uploads/wm-front-silver.jpg",
  },
  {
    name: "Bosch Series 6 Front Load 7kg",
    description: "German-engineered 7kg front load washer with anti-vibration design and quick 15-min wash.",
    price: 34990,
    category: "Washing Machines",
    subCategory: "Front Load",
    stock: 9,
    image: "http://localhost:5000/uploads/wm-front-white.jpg",
  },
  {
    name: "IFB Senator Front Load 8kg",
    description: "8kg stainless steel drum front load washer with cradle wash for delicate fabrics.",
    price: 33490,
    category: "Washing Machines",
    subCategory: "Front Load",
    stock: 14,
    image: "http://localhost:5000/uploads/wm-front-silver.jpg",
  },
  {
    name: "Whirlpool Top Load 7.5kg",
    description: "Fully automatic 7.5kg top load washing machine with 6th Sense smart sensors and hard-water wash.",
    price: 18990,
    category: "Washing Machines",
    subCategory: "Top Load",
    stock: 18,
    image: "http://localhost:5000/uploads/wm-top-silver.jpg",
  },
  {
    name: "LG Smart Top Load 7kg",
    description: "7kg smart inverter top load washer with TurboDrum and soft-close glass lid.",
    price: 19490,
    category: "Washing Machines",
    subCategory: "Top Load",
    stock: 20,
    image: "http://localhost:5000/uploads/wm-top-silver.jpg",
  },
  {
    name: "Godrej Semi-Automatic 7kg",
    description: "Compact 7kg twin-tub semi-automatic washing machine with active soak and rust-proof body.",
    price: 11490,
    category: "Washing Machines",
    subCategory: "Semi-Automatic",
    stock: 22,
    image: "http://localhost:5000/uploads/wm-top-silver.jpg",
  },
  {
    name: "Haier Semi-Automatic 8kg",
    description: "8kg twin-tub semi-automatic washer with powerful spin dry and vortex pulsator.",
    price: 12990,
    category: "Washing Machines",
    subCategory: "Semi-Automatic",
    stock: 16,
    image: "http://localhost:5000/uploads/wm-front-white.jpg",
  },
];

// Syncs Fashion & Sports categories/subcategories and sample products
const seedProducts = async () => {
  try {
    ensureSportsImages();

    // Remove non-fashion/non-sports default categories & their seeded products
    await Category.deleteMany({ name: { $in: ["Electronics", "Home & Living"] } });
    await Product.deleteMany({ category: { $in: ["Electronics", "Home & Living"] } });

    // Upsert default categories with subcategories
    for (const cat of defaultCategories) {
      await Category.findOneAndUpdate(
        { name: cat.name },
        {
          $set: {
            description: cat.description,
            subcategories: cat.subcategories,
          },
        },
        { upsert: true, new: true }
      );
    }

    // Add missing sample products or update category/subCategory
    for (const item of sampleProducts) {
      const existing = await Product.findOne({ name: item.name });
      if (!existing) {
        await Product.create(item);
      } else if (!existing.subCategory || existing.category !== item.category) {
        await Product.updateOne(
          { _id: existing._id },
          { $set: { category: item.category, subCategory: item.subCategory } }
        );
      }
    }
  } catch (error) {
    console.error("Seed Products Error:", error.message);
  }
};

module.exports = seedProducts;
