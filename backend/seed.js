const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const dbEngine = require('./utils/dbEngine');

dotenv.config();

const defaultServices = [
  {
    name: 'Synthetic Oil & Filter Change',
    description: 'Premium synthetic motor oil replacement, new high-performance oil filter, and full multi-point fluid inspections.',
    category: 'Maintenance',
    price: 65,
    duration: '30-45 Mins'
  },
  {
    name: 'Advanced Engine Diagnostics',
    description: 'Computerized diagnostic system scanning, sensor checks, dashboard fault light analysis, and written technician report.',
    category: 'Diagnostics',
    price: 110,
    duration: '1 Hour'
  },
  {
    name: 'Front Brake Pads & Rotors Service',
    description: 'Ceramic brake pad replacement, brand new premium rotor installation, caliper lubrication, and road testing.',
    category: 'Repairs',
    price: 240,
    duration: '1.5-2 Hours'
  },
  {
    name: 'Precision Wheel Alignment & Balancing',
    description: 'Four-wheel mechanical alignment check and high-speed tire balancing to eliminate highway vibrations.',
    category: 'Maintenance',
    price: 85,
    duration: '1 Hour'
  },
  {
    name: 'Ultra Premium Detailing & Paint Protection',
    description: 'Exterior clay-bar paint purification, machine dual-action paint polish, interior deep detailing, and premium polymer sealant.',
    category: 'Detailing',
    price: 380,
    duration: '4-5 Hours'
  },
  {
    name: 'AC System Recovery & Recharge',
    description: 'Evacuation of refrigerant, vacuum pressure check for leaks, lubrication recharge, and precise R134a/YF gas top-off.',
    category: 'Maintenance',
    price: 120,
    duration: '1 Hour'
  },
  {
    name: 'Elite Hydrolink Foam Wash & Wax',
    description: 'Thorough exterior high-pressure foam bath, detailed tire & wheel cleaning, streak-free glass shine, hand blow-dry, and premium gloss wax seal.',
    category: 'Washing',
    price: 55,
    duration: '45 Mins'
  },
  {
    name: 'Apex Periodic General Servicing',
    description: 'Comprehensive 50-point safety check, motor oil & filter replacement, air/cabin filter inspection, fluid top-offs, spark plug gap test, and full brake scan.',
    category: 'Maintenance',
    price: 180,
    duration: '2-3 Hours'
  },
  {
    name: 'Supreme Complete Detailing & Ceramic Guard',
    description: 'Professional stage-1 paint correction, clay-bar decontamination, deep interior steam sterilization, and a multi-year ceramic coating application for permanent shine.',
    category: 'Detailing',
    price: 450,
    duration: '4-5 Hours'
  }
];

const seedDB = async () => {
  try {
    await connectDB();
    console.log('Starting database seeding process...');

    // Seed default services
    const existingServices = await dbEngine.services.find({});
    if (existingServices.length === 0) {
      console.log('Services catalog is empty. Adding standard service catalog packages...');
      for (const svc of defaultServices) {
        const created = await dbEngine.services.create(svc);
        console.log(`Successfully seeded service: "${created.name}"`);
      }
    } else {
      console.log(`Services catalog already seeded with ${existingServices.length} entries.`);
    }

    // Seed default admin account
    const adminEmail = 'admin@asc.com';
    const adminExists = await dbEngine.users.findOne({ email: adminEmail });
    if (!adminExists) {
      console.log('No administrative account found. Registering default manager credentials...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      
      const createdAdmin = await dbEngine.users.create({
        name: 'ASC System Manager',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin'
      });
      console.log(`Successfully registered Admin user: "${createdAdmin.email}" (default password: "admin123")`);
    } else {
      console.log(`Administrator account "${adminEmail}" already exists.`);
    }

    // Seed default customer account
    const customerEmail = 'jaaprince999@gmail.com';
    const customerExists = await dbEngine.users.findOne({ email: customerEmail });
    if (!customerExists) {
      console.log('No default customer account found. Registering default customer credentials...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('user123', salt);
      
      const createdCustomer = await dbEngine.users.create({
        name: 'Prince',
        email: customerEmail,
        password: hashedPassword,
        role: 'customer'
      });
      console.log(`Successfully registered Customer user: "${createdCustomer.email}" (default password: "user123")`);
    } else {
      console.log(`Customer account "${customerEmail}" already exists.`);
    }

    console.log('Database seeding process completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding database records:', err);
    process.exit(1);
  }
};

seedDB();
