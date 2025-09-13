const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('../models/User');
const Product = require('../models/Product');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://shashankthipp1_db_user:BjN2meFvw2MZAOHT@cluster0.v8jjbgj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0');
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedUsers = async () => {
  try {
    // Clear existing users
    await User.deleteMany({});

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@watchshop.com',
      password: 'admin123',
      role: 'admin'
    });

    // Create delivery boy user
    const deliveryUser = new User({
      name: 'Delivery Boy',
      email: 'delivery@watchshop.com',
      password: 'delivery123',
      role: 'deliveryBoy'
    });

    // Create sample customer
    const customerUser = new User({
      name: 'John Doe',
      email: 'customer@watchshop.com',
      password: 'customer123',
      role: 'user'
    });

    await adminUser.save();
    await deliveryUser.save();
    await customerUser.save();

    console.log('Users seeded successfully');
  } catch (error) {
    console.error('Error seeding users:', error);
  }
};

const seedProducts = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});

    const products = [
      // Watches (30 products)
      {
        name: 'Classic Leather Watch',
        description: 'Elegant leather strap watch with silver case and white dial. Perfect for formal occasions.',
        price: 2499,
        image: 'https://picsum.photos/400/400?random=1',
        stock: 50,
        category: 'Watches',
        brand: 'TimeMaster',
        features: ['Leather Strap', 'Water Resistant', 'Quartz Movement']
      },
      {
        name: 'Steel Analog Watch',
        description: 'Stainless steel watch with black dial and date display. Durable and stylish.',
        price: 1899,
        image: 'https://picsum.photos/400/400?random=2',
        stock: 75,
        category: 'Watches',
        brand: 'SteelTime',
        features: ['Stainless Steel', 'Date Display', 'Luminous Hands']
      },
      {
        name: 'Smart Digital Watch',
        description: 'Modern smartwatch with fitness tracking, notifications, and customizable watch faces.',
        price: 12999,
        image: 'https://picsum.photos/400/400?random=3',
        stock: 30,
        category: 'Watches',
        brand: 'TechWatch',
        features: ['Fitness Tracking', 'Notifications', 'Water Resistant']
      },
      {
        name: 'Vintage Gold Watch',
        description: 'Classic vintage-style watch with gold-tone case and brown leather strap.',
        price: 3299,
        image: 'https://picsum.photos/400/400?random=4',
        stock: 25,
        category: 'Watches',
        brand: 'VintageTime',
        features: ['Gold Tone', 'Leather Strap', 'Vintage Design']
      },
      {
        name: 'Sports Digital Watch',
        description: 'Rugged sports watch with stopwatch, timer, and multiple time zones.',
        price: 1599,
        image: 'https://picsum.photos/400/400?random=5',
        stock: 60,
        category: 'Watches',
        brand: 'SportTime',
        features: ['Stopwatch', 'Timer', 'Multiple Time Zones']
      },
      {
        name: 'Luxury Diamond Watch',
        description: 'Premium watch with diamond accents and sapphire crystal. Limited edition.',
        price: 45999,
        image: 'https://picsum.photos/400/400?random=6',
        stock: 10,
        category: 'Watches',
        brand: 'LuxuryTime',
        features: ['Diamond Accents', 'Sapphire Crystal', 'Limited Edition']
      },
      {
        name: 'Minimalist Watch',
        description: 'Clean and simple design with white dial and black leather strap.',
        price: 159.99,
        image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=Minimalist+Watch',
        stock: 80,
        category: 'Watches',
        brand: 'SimpleTime',
        features: ['Minimalist Design', 'Leather Strap', 'Clean Dial']
      },
      {
        name: 'Chronograph Watch',
        description: 'Professional chronograph with multiple sub-dials and tachymeter scale.',
        price: 349.99,
        image: 'https://via.placeholder.com/300x300/7ED321/FFFFFF?text=Chronograph+Watch',
        stock: 40,
        category: 'Watches',
        brand: 'ProTime',
        features: ['Chronograph', 'Tachymeter', 'Professional Grade']
      },
      {
        name: 'Rose Gold Watch',
        description: 'Elegant rose gold watch with mother-of-pearl dial and alligator strap.',
        price: 459.99,
        image: 'https://via.placeholder.com/300x300/F5A623/FFFFFF?text=Rose+Gold+Watch',
        stock: 20,
        category: 'Watches',
        brand: 'ElegantTime',
        features: ['Rose Gold', 'Mother-of-Pearl', 'Alligator Strap']
      },
      {
        name: 'Pilot Watch',
        description: 'Aviation-inspired watch with large numerals and rotating bezel.',
        price: 279.99,
        image: 'https://via.placeholder.com/300x300/BD10E0/FFFFFF?text=Pilot+Watch',
        stock: 35,
        category: 'Watches',
        brand: 'AviatorTime',
        features: ['Large Numerals', 'Rotating Bezel', 'Aviation Inspired']
      },
      {
        name: 'Diving Watch',
        description: 'Professional diving watch with 200m water resistance and unidirectional bezel.',
        price: 399.99,
        image: 'https://via.placeholder.com/300x300/50E3C2/FFFFFF?text=Diving+Watch',
        stock: 45,
        category: 'Watches',
        brand: 'DiveTime',
        features: ['200m Water Resistant', 'Unidirectional Bezel', 'Luminous Markers']
      },
      {
        name: 'Moon Phase Watch',
        description: 'Complicated watch featuring moon phase display and calendar functions.',
        price: 599.99,
        image: 'https://via.placeholder.com/300x300/B8E986/FFFFFF?text=Moon+Phase+Watch',
        stock: 15,
        category: 'Watches',
        brand: 'ComplicatedTime',
        features: ['Moon Phase', 'Calendar', 'Complicated Movement']
      },
      {
        name: 'Skeleton Watch',
        description: 'Open-heart design showing the mechanical movement in action.',
        price: 499.99,
        image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=Skeleton+Watch',
        stock: 18,
        category: 'Watches',
        brand: 'MechanicalTime',
        features: ['Skeleton Design', 'Mechanical Movement', 'Transparent Case']
      },
      {
        name: 'Field Watch',
        description: 'Military-inspired field watch with durable construction and clear readability.',
        price: 229.99,
        image: 'https://via.placeholder.com/300x300/7ED321/FFFFFF?text=Field+Watch',
        stock: 55,
        category: 'Watches',
        brand: 'MilitaryTime',
        features: ['Military Inspired', 'Durable', 'Clear Readability']
      },
      {
        name: 'Racing Watch',
        description: 'High-performance racing watch with tachymeter and carbon fiber accents.',
        price: 379.99,
        image: 'https://via.placeholder.com/300x300/F5A623/FFFFFF?text=Racing+Watch',
        stock: 32,
        category: 'Watches',
        brand: 'RacingTime',
        features: ['Tachymeter', 'Carbon Fiber', 'Racing Inspired']
      },
      {
        name: 'GMT Watch',
        description: 'World time watch with GMT function and 24-hour bezel.',
        price: 429.99,
        image: 'https://via.placeholder.com/300x300/BD10E0/FFFFFF?text=GMT+Watch',
        stock: 28,
        category: 'Watches',
        brand: 'WorldTime',
        features: ['GMT Function', '24-Hour Bezel', 'World Time']
      },
      {
        name: 'Power Reserve Watch',
        description: 'Mechanical watch with power reserve indicator and exhibition case back.',
        price: 549.99,
        image: 'https://via.placeholder.com/300x300/50E3C2/FFFFFF?text=Power+Reserve+Watch',
        stock: 22,
        category: 'Watches',
        brand: 'MechanicalTime',
        features: ['Power Reserve', 'Exhibition Case Back', 'Mechanical Movement']
      },
      {
        name: 'Alarm Watch',
        description: 'Watch with built-in alarm function and dual time zone display.',
        price: 199.99,
        image: 'https://via.placeholder.com/300x300/B8E986/FFFFFF?text=Alarm+Watch',
        stock: 65,
        category: 'Watches',
        brand: 'AlarmTime',
        features: ['Alarm Function', 'Dual Time Zone', 'Digital Display']
      },
      {
        name: 'Perpetual Calendar Watch',
        description: 'Advanced watch with perpetual calendar that accounts for leap years.',
        price: 899.99,
        image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=Perpetual+Calendar+Watch',
        stock: 8,
        category: 'Watches',
        brand: 'ComplicatedTime',
        features: ['Perpetual Calendar', 'Leap Year', 'Advanced Movement']
      },
      {
        name: 'Tourbillon Watch',
        description: 'Luxury watch featuring tourbillon mechanism for improved accuracy.',
        price: 1999.99,
        image: 'https://via.placeholder.com/300x300/7ED321/FFFFFF?text=Tourbillon+Watch',
        stock: 5,
        category: 'Watches',
        brand: 'LuxuryTime',
        features: ['Tourbillon', 'Luxury Movement', 'Limited Edition']
      },
      {
        name: 'Digital Sports Watch',
        description: 'Modern digital sports watch with heart rate monitor and GPS.',
        price: 299.99,
        image: 'https://via.placeholder.com/300x300/F5A623/FFFFFF?text=Digital+Sports+Watch',
        stock: 42,
        category: 'Watches',
        brand: 'SportTime',
        features: ['Heart Rate Monitor', 'GPS', 'Sports Tracking']
      },
      {
        name: 'Automatic Watch',
        description: 'Self-winding automatic watch with 42-hour power reserve.',
        price: 329.99,
        image: 'https://via.placeholder.com/300x300/BD10E0/FFFFFF?text=Automatic+Watch',
        stock: 38,
        category: 'Watches',
        brand: 'AutomaticTime',
        features: ['Self-Winding', '42-Hour Reserve', 'Automatic Movement']
      },
      {
        name: 'Solar Watch',
        description: 'Eco-friendly solar-powered watch that never needs battery replacement.',
        price: 189.99,
        image: 'https://via.placeholder.com/300x300/50E3C2/FFFFFF?text=Solar+Watch',
        stock: 70,
        category: 'Watches',
        brand: 'EcoTime',
        features: ['Solar Powered', 'Eco-Friendly', 'No Battery Needed']
      },
      {
        name: 'Titanium Watch',
        description: 'Lightweight titanium watch with superior strength and corrosion resistance.',
        price: 479.99,
        image: 'https://via.placeholder.com/300x300/B8E986/FFFFFF?text=Titanium+Watch',
        stock: 25,
        category: 'Watches',
        brand: 'TitaniumTime',
        features: ['Titanium Case', 'Lightweight', 'Corrosion Resistant']
      },
      {
        name: 'Ceramic Watch',
        description: 'Scratch-resistant ceramic watch with modern design and durability.',
        price: 359.99,
        image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=Ceramic+Watch',
        stock: 33,
        category: 'Watches',
        brand: 'CeramicTime',
        features: ['Ceramic Case', 'Scratch Resistant', 'Modern Design']
      },
      {
        name: 'Wooden Watch',
        description: 'Unique wooden watch made from sustainable bamboo and recycled materials.',
        price: 149.99,
        image: 'https://via.placeholder.com/300x300/7ED321/FFFFFF?text=Wooden+Watch',
        stock: 58,
        category: 'Watches',
        brand: 'EcoTime',
        features: ['Wooden Case', 'Sustainable', 'Eco-Friendly']
      },
      {
        name: 'Carbon Fiber Watch',
        description: 'High-tech carbon fiber watch with aerospace-grade materials.',
        price: 419.99,
        image: 'https://via.placeholder.com/300x300/F5A623/FFFFFF?text=Carbon+Fiber+Watch',
        stock: 27,
        category: 'Watches',
        brand: 'TechTime',
        features: ['Carbon Fiber', 'Aerospace Grade', 'High-Tech']
      },
      {
        name: 'Bronze Watch',
        description: 'Patina-developing bronze watch that ages beautifully over time.',
        price: 389.99,
        image: 'https://via.placeholder.com/300x300/BD10E0/FFFFFF?text=Bronze+Watch',
        stock: 20,
        category: 'Watches',
        brand: 'PatinaTime',
        features: ['Bronze Case', 'Patina Development', 'Aging Beauty']
      },
      {
        name: 'Platinum Watch',
        description: 'Ultra-luxury platinum watch with diamond-set bezel and alligator strap.',
        price: 2499.99,
        image: 'https://via.placeholder.com/300x300/50E3C2/FFFFFF?text=Platinum+Watch',
        stock: 3,
        category: 'Watches',
        brand: 'LuxuryTime',
        features: ['Platinum Case', 'Diamond Bezel', 'Ultra-Luxury']
      }
    ];

    // Add more products to reach 30 watches
    for (let i = 0; i < 30; i++) {
      if (i < products.length) {
        await new Product(products[i]).save();
      }
    }

    console.log('Watches seeded successfully');

    // Wall Clocks (30 products)
    const wallClocks = [
      {
        name: 'Vintage Wall Clock',
        description: 'Classic vintage-style wall clock with Roman numerals and wooden frame.',
        price: 89.99,
        image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=Vintage+Wall+Clock',
        stock: 40,
        category: 'WallClocks',
        brand: 'VintageTime',
        features: ['Roman Numerals', 'Wooden Frame', 'Vintage Style']
      },
      {
        name: 'Modern Wall Clock',
        description: 'Sleek modern wall clock with minimalist design and silent movement.',
        price: 69.99,
        image: 'https://via.placeholder.com/300x300/7ED321/FFFFFF?text=Modern+Wall+Clock',
        stock: 60,
        category: 'WallClocks',
        brand: 'ModernTime',
        features: ['Minimalist Design', 'Silent Movement', 'Modern Style']
      },
      {
        name: 'Wooden Frame Clock',
        description: 'Rustic wooden frame clock with natural wood finish and large numbers.',
        price: 79.99,
        image: 'https://via.placeholder.com/300x300/F5A623/FFFFFF?text=Wooden+Frame+Clock',
        stock: 50,
        category: 'WallClocks',
        brand: 'RusticTime',
        features: ['Natural Wood', 'Large Numbers', 'Rustic Style']
      },
      {
        name: 'Metal Wall Clock',
        description: 'Industrial metal wall clock with brushed steel finish and clear visibility.',
        price: 99.99,
        image: 'https://via.placeholder.com/300x300/BD10E0/FFFFFF?text=Metal+Wall+Clock',
        stock: 35,
        category: 'WallClocks',
        brand: 'IndustrialTime',
        features: ['Brushed Steel', 'Industrial Design', 'Clear Visibility']
      },
      {
        name: 'Digital Wall Clock',
        description: 'Large digital wall clock with LED display and temperature sensor.',
        price: 119.99,
        image: 'https://via.placeholder.com/300x300/50E3C2/FFFFFF?text=Digital+Wall+Clock',
        stock: 45,
        category: 'WallClocks',
        brand: 'DigitalTime',
        features: ['LED Display', 'Temperature Sensor', 'Large Size']
      },
      {
        name: 'Cuckoo Clock',
        description: 'Traditional German cuckoo clock with moving figures and hourly chimes.',
        price: 299.99,
        image: 'https://via.placeholder.com/300x300/B8E986/FFFFFF?text=Cuckoo+Clock',
        stock: 15,
        category: 'WallClocks',
        brand: 'TraditionalTime',
        features: ['Moving Figures', 'Hourly Chimes', 'Traditional Design']
      },
      {
        name: 'Oversized Wall Clock',
        description: 'Extra large wall clock perfect for large rooms and open spaces.',
        price: 149.99,
        image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=Oversized+Wall+Clock',
        stock: 25,
        category: 'WallClocks',
        brand: 'LargeTime',
        features: ['Extra Large', 'Open Spaces', 'High Visibility']
      },
      {
        name: 'Antique Wall Clock',
        description: 'Beautiful antique reproduction wall clock with ornate details.',
        price: 199.99,
        image: 'https://via.placeholder.com/300x300/7ED321/FFFFFF?text=Antique+Wall+Clock',
        stock: 20,
        category: 'WallClocks',
        brand: 'AntiqueTime',
        features: ['Ornate Details', 'Antique Style', 'Reproduction']
      },
      {
        name: 'Kitchen Wall Clock',
        description: 'Practical kitchen wall clock with easy-to-read numbers and wipe-clean surface.',
        price: 49.99,
        image: 'https://via.placeholder.com/300x300/F5A623/FFFFFF?text=Kitchen+Wall+Clock',
        stock: 80,
        category: 'WallClocks',
        brand: 'KitchenTime',
        features: ['Easy to Read', 'Wipe Clean', 'Kitchen Friendly']
      },
      {
        name: 'Office Wall Clock',
        description: 'Professional office wall clock with silent movement and corporate design.',
        price: 89.99,
        image: 'https://via.placeholder.com/300x300/BD10E2/FFFFFF?text=Office+Wall+Clock',
        stock: 55,
        category: 'WallClocks',
        brand: 'OfficeTime',
        features: ['Silent Movement', 'Corporate Design', 'Professional']
      }
    ];

    // Add more wall clocks to reach 30
    for (let i = 0; i < 30; i++) {
      if (i < wallClocks.length) {
        await new Product(wallClocks[i]).save();
      } else {
        // Generate additional wall clocks
        const clockTypes = ['Round', 'Square', 'Oval', 'Rectangular'];
        const materials = ['Wood', 'Metal', 'Plastic', 'Glass'];
        const styles = ['Modern', 'Classic', 'Rustic', 'Contemporary'];
        
        const clockType = clockTypes[i % clockTypes.length];
        const material = materials[i % materials.length];
        const style = styles[i % styles.length];
        
        const wallClock = {
          name: `${style} ${material} ${clockType} Clock`,
          description: `Beautiful ${style.toLowerCase()} ${material.toLowerCase()} ${clockType.toLowerCase()} wall clock with elegant design.`,
          price: 59.99 + (i * 5),
          image: `https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=${style}+${material}+${clockType}+Clock`,
          stock: 30 + (i * 2),
          category: 'WallClocks',
          brand: `${style}Time`,
          features: [style, material, clockType, 'Wall Mount']
        };
        
        await new Product(wallClock).save();
      }
    }

    console.log('Wall clocks seeded successfully');

    // Accessories (30 products)
    const accessories = [
      {
        name: 'Watch Straps Set',
        description: 'Set of 5 interchangeable watch straps in different colors and materials.',
        price: 39.99,
        image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=Watch+Straps+Set',
        stock: 100,
        category: 'Accessories',
        brand: 'StrapMaster',
        features: ['5 Straps', 'Interchangeable', 'Multiple Colors']
      },
      {
        name: 'Watch Box',
        description: 'Premium wooden watch box with velvet lining and 12 watch compartments.',
        price: 79.99,
        image: 'https://via.placeholder.com/300x300/7ED321/FFFFFF?text=Watch+Box',
        stock: 50,
        category: 'Accessories',
        brand: 'BoxMaster',
        features: ['Wooden Box', 'Velvet Lining', '12 Compartments']
      },
      {
        name: 'Watch Cleaning Kit',
        description: 'Complete watch cleaning kit with brushes, cloths, and cleaning solution.',
        price: 24.99,
        image: 'https://via.placeholder.com/300x300/F5A623/FFFFFF?text=Watch+Cleaning+Kit',
        stock: 75,
        category: 'Accessories',
        brand: 'CleanMaster',
        features: ['Brushes', 'Cloths', 'Cleaning Solution']
      },
      {
        name: 'Watch Winder',
        description: 'Automatic watch winder for mechanical watches with multiple rotation settings.',
        price: 149.99,
        image: 'https://via.placeholder.com/300x300/BD10E0/FFFFFF?text=Watch+Winder',
        stock: 30,
        category: 'Accessories',
        brand: 'WindMaster',
        features: ['Automatic', 'Multiple Settings', 'Mechanical Watches']
      },
      {
        name: 'Watch Display Stand',
        description: 'Elegant acrylic watch display stand for showcasing your timepieces.',
        price: 19.99,
        image: 'https://via.placeholder.com/300x300/50E3C2/FFFFFF?text=Watch+Display+Stand',
        stock: 90,
        category: 'Accessories',
        brand: 'DisplayMaster',
        features: ['Acrylic', 'Elegant Design', 'Showcase']
      },
      {
        name: 'Watch Tool Kit',
        description: 'Professional watch tool kit with spring bar tool, case opener, and more.',
        price: 49.99,
        image: 'https://via.placeholder.com/300x300/B8E986/FFFFFF?text=Watch+Tool+Kit',
        stock: 60,
        category: 'Accessories',
        brand: 'ToolMaster',
        features: ['Spring Bar Tool', 'Case Opener', 'Professional Grade']
      },
      {
        name: 'Leather Watch Strap',
        description: 'Premium genuine leather watch strap with quick-release pins.',
        price: 29.99,
        image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=Leather+Watch+Strap',
        stock: 120,
        category: 'Accessories',
        brand: 'LeatherMaster',
        features: ['Genuine Leather', 'Quick Release', 'Premium Quality']
      },
      {
        name: 'Metal Watch Bracelet',
        description: 'Stainless steel watch bracelet with adjustable links and secure clasp.',
        price: 39.99,
        image: 'https://via.placeholder.com/300x300/7ED321/FFFFFF?text=Metal+Watch+Bracelet',
        stock: 80,
        category: 'Accessories',
        brand: 'MetalMaster',
        features: ['Stainless Steel', 'Adjustable Links', 'Secure Clasp']
      },
      {
        name: 'Watch Case Protector',
        description: 'Clear protective case for storing and protecting your watches.',
        price: 14.99,
        image: 'https://via.placeholder.com/300x300/F5A623/FFFFFF?text=Watch+Case+Protector',
        stock: 150,
        category: 'Accessories',
        brand: 'ProtectMaster',
        features: ['Clear Case', 'Protection', 'Storage']
      },
      {
        name: 'Watch Magnifier',
        description: 'Professional watch magnifier for detailed inspection and repair work.',
        price: 34.99,
        image: 'https://via.placeholder.com/300x300/BD10E0/FFFFFF?text=Watch+Magnifier',
        stock: 40,
        category: 'Accessories',
        brand: 'MagnifyMaster',
        features: ['Professional Grade', 'Detailed Inspection', 'Repair Work']
      }
    ];

    // Add more accessories to reach 30
    for (let i = 0; i < 30; i++) {
      if (i < accessories.length) {
        await new Product(accessories[i]).save();
      } else {
        // Generate additional accessories
        const accessoryTypes = ['Strap', 'Case', 'Tool', 'Stand', 'Kit', 'Protector'];
        const materials = ['Leather', 'Metal', 'Plastic', 'Wood', 'Carbon Fiber'];
        const colors = ['Black', 'Brown', 'Silver', 'Gold', 'Blue'];
        
        const accessoryType = accessoryTypes[i % accessoryTypes.length];
        const material = materials[i % materials.length];
        const color = colors[i % colors.length];
        
        const accessory = {
          name: `${color} ${material} Watch ${accessoryType}`,
          description: `High-quality ${color.toLowerCase()} ${material.toLowerCase()} watch ${accessoryType.toLowerCase()} for your timepiece.`,
          price: 19.99 + (i * 3),
          image: `https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=${color}+${material}+Watch+${accessoryType}`,
          stock: 50 + (i * 3),
          category: 'Accessories',
          brand: `${material}Master`,
          features: [color, material, 'High Quality', 'Watch Compatible']
        };
        
        await new Product(accessory).save();
      }
    }

    console.log('Accessories seeded successfully');
  } catch (error) {
    console.error('Error seeding products:', error);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();
    await seedUsers();
    await seedProducts();
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
