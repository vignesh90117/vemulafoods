import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const DB_DIR = path.join(process.cwd(), 'src', 'data', 'db');

// Ensure database directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Helper to read JSON file
function readJson(filename: string): any[] {
  const filePath = path.join(DB_DIR, filename);
  if (!fs.existsSync(filePath)) {
    return [];
  }
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading database file: ${filename}`, error);
    return [];
  }
}

// Helper to write JSON file
function writeJson(filename: string, data: any[]) {
  const filePath = path.join(DB_DIR, filename);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error(`Error writing database file: ${filename}`, error);
  }
}

// Initial seed data generator
function getInitialData(filename: string): any[] {
  switch (filename) {
    case 'users.json':
      return [
        {
          id: 'admin-1',
          email: 'admin@vemulafoods.com',
          // Plain password for mock fallback, in production we hash it.
          // Since it's a fallback, we allow simplified login
          password: 'VemulaAdmin2026!',
          name: 'Vemula Admin',
          role: 'ADMIN',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];

    case 'categories.json':
      return [
        { id: 'cat-1', name: 'Rice', slug: 'rice', description: 'Premium aromatic basmati and short grain rice sourced directly from farms.', image: '/images/categories/rice.png', createdAt: new Date().toISOString() },
        { id: 'cat-2', name: 'Pulses', slug: 'pulses', description: 'Nutritious, high-protein organic dals and beans cleaned and processed to perfection.', image: '/images/categories/pulses.png', createdAt: new Date().toISOString() },
        { id: 'cat-3', name: 'Grains', slug: 'grains', description: 'Whole grains like wheat, barley, and oats packed with dietary fiber and natural goodness.', image: '/images/categories/grains.png', createdAt: new Date().toISOString() },
        { id: 'cat-4', name: 'Millets', slug: 'millets', description: 'Superfood millets rich in minerals, gluten-free, and ideal for a healthy diet.', image: '/images/categories/millets.png', createdAt: new Date().toISOString() },
        { id: 'cat-5', name: 'Flour', slug: 'flour', description: 'Chakki-fresh whole wheat flour, multigrain flour, and gluten-free ragi flour.', image: '/images/categories/flour.png', createdAt: new Date().toISOString() },
        { id: 'cat-6', name: 'Future Products', slug: 'future-products', description: 'Upcoming range of cold-pressed oils, pure spices, and organic masalas coming soon.', image: '/images/categories/future.png', createdAt: new Date().toISOString() },
      ];

    case 'products.json':
      return [
        {
          id: 'prod-1',
          name: 'Premium Basmati Rice (Royal Aroma)',
          slug: 'premium-basmati-rice',
          categorySlug: 'rice',
          description: 'Aromatic, long-grain basmati rice aged to perfection for non-sticky texture and divine fragrance.',
          nutrition: JSON.stringify({
            servingSize: '100g',
            calories: '350 kcal',
            protein: '8.5g',
            carbs: '78g',
            fat: '0.5g',
            fiber: '1.2g',
            sodium: '0mg'
          }),
          benefits: 'Aromatic fragrance;Extra long grains;Aged for 12+ months;Low glycemic index;Perfect for Biryani and Pulao',
          sizes: '1kg, 5kg, 10kg, 25kg',
          images: '/images/products/basmati.png',
          availability: true,
          brochureUrl: '/docs/basmati_brochure.pdf',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'prod-2',
          name: 'Classic Sona Masoori Rice',
          slug: 'classic-sona-masoori',
          categorySlug: 'rice',
          description: 'Lightweight and aromatic medium-grain rice, a staple for daily South Indian meals.',
          nutrition: JSON.stringify({
            servingSize: '100g',
            calories: '348 kcal',
            protein: '7.0g',
            carbs: '79g',
            fat: '0.4g',
            fiber: '0.8g',
            sodium: '0mg'
          }),
          benefits: 'Light and easy to digest;Perfect for daily meals;Cleaned and sorted using optical sortex;Source of quick energy',
          sizes: '5kg, 10kg, 25kg',
          images: '/images/products/sona_masoori.png',
          availability: true,
          brochureUrl: '/docs/sona_masoori_brochure.pdf',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'prod-3',
          name: 'Premium Toor Dal (Split Pigeon Peas)',
          slug: 'premium-toor-dal',
          categorySlug: 'pulses',
          description: 'Latur-sourced premium unpolished toor dal. Cleaned and sortex-passed to preserve high protein value.',
          nutrition: JSON.stringify({
            servingSize: '100g',
            calories: '343 kcal',
            protein: '22g',
            carbs: '58g',
            fat: '1.5g',
            fiber: '15g',
            sodium: '5mg'
          }),
          benefits: 'Rich source of plant protein;High dietary fiber;No artificial colors or polishing agents;Fast cooking time;Sourced from natural dry farms',
          sizes: '500g, 1kg, 5kg',
          images: '/images/products/toor_dal.png',
          availability: true,
          brochureUrl: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'prod-4',
          name: 'Organic Moong Dal (Split Yellow Gram)',
          slug: 'organic-moong-dal',
          categorySlug: 'pulses',
          description: 'Sweet and easily digestible split moong dal, perfect for khichdi and traditional kootu recipes.',
          nutrition: JSON.stringify({
            servingSize: '100g',
            calories: '348 kcal',
            protein: '24g',
            carbs: '56g',
            fat: '1.2g',
            fiber: '16g',
            sodium: '6mg'
          }),
          benefits: 'High protein and low fat;Easily digestible, good for kids;Rich in folate and essential minerals;100% organic crop;Strict quality checks',
          sizes: '500g, 1kg',
          images: '/images/products/moong_dal.png',
          availability: true,
          brochureUrl: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'prod-5',
          name: 'Sorghum Millet (Jowar Grains)',
          slug: 'sorghum-millet-jowar',
          categorySlug: 'millets',
          description: 'Whole sorghum grains, an ancient gluten-free superfood crop rich in iron and calcium.',
          nutrition: JSON.stringify({
            servingSize: '100g',
            calories: '339 kcal',
            protein: '11.3g',
            carbs: '74.6g',
            fat: '3.3g',
            fiber: '6.3g',
            sodium: '2mg'
          }),
          benefits: 'Gluten-free wheat alternative;Controls blood sugar level;High calcium & iron content;Promotes bone health;Rich in dietary antioxidants',
          sizes: '500g, 1kg',
          images: '/images/products/jowar.png',
          availability: true,
          brochureUrl: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'prod-6',
          name: 'Finger Millet (Ragi Grains)',
          slug: 'finger-millet-ragi',
          categorySlug: 'millets',
          description: 'Nutrient-dense whole ragi grains, highly rich in calcium and amino acids, optimal for porridge.',
          nutrition: JSON.stringify({
            servingSize: '100g',
            calories: '328 kcal',
            protein: '7.3g',
            carbs: '72g',
            fat: '1.3g',
            fiber: '11.5g',
            sodium: '5mg'
          }),
          benefits: 'Highest calcium content among cereals;Ideal food for infants and toddlers;Helps in weight management;Low glycemic index;Natural cooling properties',
          sizes: '500g, 1kg',
          images: '/images/products/ragi.png',
          availability: true,
          brochureUrl: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'prod-7',
          name: 'Chakki Fresh Sharbati Atta',
          slug: 'chakki-fresh-sharbati-atta',
          categorySlug: 'flour',
          description: 'Soft whole wheat flour milled from 100% premium Sharbati wheat grains from Madhya Pradesh.',
          nutrition: JSON.stringify({
            servingSize: '100g',
            calories: '364 kcal',
            protein: '12g',
            carbs: '73g',
            fat: '1.8g',
            fiber: '11g',
            sodium: '2mg'
          }),
          benefits: 'Sourced from premium Sharbati grains;Makes extremely soft and fluffy rotis;Retains moisture for hours;High bran content for gut health;Milled using traditional stone-ground chakki',
          sizes: '1kg, 5kg, 10kg',
          images: '/images/products/atta.png',
          availability: true,
          brochureUrl: '/docs/atta_brochure.pdf',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];

    case 'blogs.json':
      return [
        {
          id: 'blog-1',
          title: 'The Nutritional Powerhouse: Why Millets are Making a Comeback',
          slug: 'why-millets-are-making-comeback',
          content: 'Millets are among the oldest cultivated crops in human history. For centuries, they were a staple in Indian households before being overshadowed by rice and wheat. Today, they are making a massive comeback, and for good reason.\n\n### Nutritional Benefits of Millets\nMillets are gluten-free, rich in dietary fiber, and packed with essential minerals like calcium, iron, and magnesium. Unlike polished white rice, millets release glucose slowly into the bloodstream, making them an excellent choice for individuals managing diabetes.\n\n1. **High in Fiber**: Excellent for gut health and digestion.\n2. **Rich in Minerals**: Ragi (Finger Millet) has 3x more calcium than milk.\n3. **Gluten-Free**: Perfect for individuals with gluten sensitivities.\n\n### Incorporating Millets into Your Daily Diet\nTransitioning to millets doesn\'t mean giving up your favorite foods. You can easily make Ragi Idli, Jowar Roti, or Foxtail Millet Khichdi. Start by substituting one meal a day and experience the difference in your energy levels.',
          excerpt: 'Explore the health benefits of millets, the ancient Indian superfood, and learn how to easily incorporate them into your daily diet.',
          image: '/images/blog/millets.png',
          category: 'Health & Nutrition',
          author: 'Dr. Anjali Vemula',
          readTime: '5 min read',
          publishedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'blog-2',
          title: 'Aged Basmati Rice: The Secret to the Perfect Biryani',
          slug: 'aged-basmati-rice-perfect-biryani',
          content: 'Have you ever wondered why Biryani at high-end restaurants has such long, separate, and fluffy grains? The secret lies in using aged basmati rice. In this article, we explain the science behind aging rice and why it is crucial for culinary success.\n\n### What Happens When Rice Ages?\nDuring the aging process (typically 12 to 24 months), the moisture content of the rice grain decreases. This concentrates the natural starches and aromas. When cooked, the starch doesn\'t gelatinize, preventing the grains from sticking together.\n\n### How to Cook Aged Basmati\n1. **Soaking**: Always soak the rice for 30 minutes before cooking. This allows the grains to absorb water evenly.\n2. **Boiling**: Cook in plenty of boiling water and drain, or use the absorption method with exactly 1.5 cups of water to 1 cup of rice.\n3. **Resting**: Let the cooked rice sit covered for 5 minutes before fluffing it with a fork.',
          excerpt: 'Learn the science behind aging basmati rice and the proper cooking techniques to achieve long, fluffy, non-sticky grains.',
          image: '/images/blog/basmati.png',
          category: 'Culinary Secrets',
          author: 'Chef Rajesh Kumar',
          readTime: '4 min read',
          publishedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];

    case 'faqs.json':
      return [
        { id: 'faq-1', question: 'Where are Vemula Foods products sourced from?', answer: 'Our products are sourced directly from partner farmers in fertile agricultural zones across India, including Madhya Pradesh for Sharbati Wheat, Latur for Pulses, and the Indo-Gangetic plains for Basmati Rice.', category: 'general' },
        { id: 'faq-2', question: 'Are your products completely organic?', answer: 'We offer both organic and premium naturally-grown product ranges. Our pulses and millets undergo zero chemical polishing, preserving their raw nutritional coat.', category: 'products' },
        { id: 'faq-3', question: 'What is the shelf life of your flours?', answer: 'Because we do not add artificial preservatives, our stone-ground flours have a shelf life of 3 to 4 months. We recommend storing them in airtight containers in a cool, dry place.', category: 'products' },
        { id: 'faq-4', question: 'How can I become an authorized distributor?', answer: 'You can apply through our Distributor Page. Fill out the comprehensive form, and our regional sales manager will contact you within 2-3 business days to discuss warehouse space and margin requirements.', category: 'distributor' },
        { id: 'faq-5', question: 'What quality certifications do you hold?', answer: 'Vemula Foods is ISO 22000:2018 certified, FSSAI approved, and conforms to HACCP food safety standards. All batches are tested in our in-house lab before packaging.', category: 'quality' }
      ];

    case 'testimonials.json':
      return [
        { id: 'test-1', name: 'Ravi Teja', role: 'Proprietor', company: 'Teja Supermarkets, Hyderabad', content: 'Our customers love the consistency of Vemula Foods Basmati Rice and Toor Dal. The packaging is premium, and their supply chain is highly reliable.', rating: 5, image: '/images/testimonials/user1.png' },
        { id: 'test-2', name: 'Sunita Sharma', role: 'Home Maker', company: 'Delhi', content: 'The Sharbati Atta is exceptionally soft. Rotis stay soft even after 6 hours. I feel secure feeding my family healthy, unpolished dals.', rating: 5, image: '/images/testimonials/user2.png' },
        { id: 'test-3', name: 'Chef Vikrant Kapoor', role: 'Executive Chef', company: 'The Grand Palace Hotel', content: 'For a chef, grain elongation and aroma are everything. Vemula Foods Aged Basmati performs consistently in every batch. Truly a premium product.', rating: 5, image: '/images/testimonials/user3.png' }
      ];

    case 'gallery.json':
      return [
        { id: 'gal-1', imageUrl: '/images/gallery/factory1.png', caption: 'State-of-the-art optical sortex machines sorting grains.', category: 'factory' },
        { id: 'gal-2', imageUrl: '/images/gallery/rice_field.png', caption: 'Our basmati rice fields during harvest season.', category: 'farmers' },
        { id: 'gal-3', imageUrl: '/images/gallery/warehouse1.png', caption: 'Clean, temperature-controlled product warehouse.', category: 'warehouse' },
        { id: 'gal-4', imageUrl: '/images/gallery/packaging1.png', caption: 'Automated nitrogen-flushed packaging line.', category: 'packaging' },
        { id: 'gal-5', imageUrl: '/images/gallery/farmers1.png', caption: 'Empowering local farmers through fair-trade sourcing.', category: 'farmers' },
        { id: 'gal-6', imageUrl: '/images/gallery/reefer_truck.png', caption: 'Our delivery fleet ready for dispatch.', category: 'vehicles' }
      ];

    case 'careers.json':
      return [
        {
          id: 'job-1',
          title: 'Area Sales Manager',
          department: 'Sales & Marketing',
          location: 'Vijayawada, AP',
          type: 'Full-time',
          experience: '3-5 years',
          description: 'We are looking for an aggressive Area Sales Manager to handle distributor expansion and retail shop penetration in coastal Andhra Pradesh.',
          requirements: 'Experience in FMCG/Food sales;Fluency in Telugu and English;Proven track record of building retail networks;Willingness to travel extensively'
        },
        {
          id: 'job-2',
          title: 'Quality Control Chemist',
          department: 'Quality Assurance',
          location: 'Processing Plant, Guntur',
          type: 'Full-time',
          experience: '2-4 years',
          description: 'Responsible for batch testing of incoming raw materials and outgoing packaged foods for compliance with FSSAI standards.',
          requirements: 'B.Sc/M.Sc in Food Technology or Chemistry;Familiarity with lab testing equipment;Knowledge of HACCP and ISO standards;Attention to detail'
        }
      ];

    case 'homepageCms.json':
      return [
        {
          id: 'homepage_content',
          heroTitle: 'Pure Grains. Pure Trust.',
          heroSubtitle: 'Sourcing the finest grains, rice, pulses, and millets directly from Indian farmers to bring nourishment to your family.',
          heroBgImage: '/images/hero/hero_bg.png',
          whyChooseUsJson: JSON.stringify([
            { title: 'Farmer Direct Sourcing', description: 'We source directly from farm unions, ensuring fair pricing for farmers and pure crops for consumers.' },
            { title: 'Optical Sorting Technology', description: 'Advanced sortex machines remove impurities, damaged grains, and foreign particles completely.' },
            { title: 'Zero Polishing', description: 'No artificial oil, powder, or water polishing is done to our dals, keeping their nutrition intact.' }
          ]),
          processJson: JSON.stringify([
            { step: '1', title: 'Farm Sourcing', description: 'Selecting prime fields and sourcing directly at harvest.' },
            { step: '2', title: 'Rigorous Testing', description: 'Verifying grain size, moisture, and chemical-free status.' },
            { step: '3', title: 'optical sorting', description: 'Passing through multi-channel sortex color cleaners.' },
            { step: '4', title: 'Premium Packaging', description: 'Nitrogen-flushed packing to prevent oxidation and moisture.' }
          ]),
          updatedAt: new Date().toISOString()
        }
      ];

    default:
      return [];
  }
}

// Ensure files are seeded if missing
const filesToSeed = [
  'users.json',
  'categories.json',
  'products.json',
  'blogs.json',
  'faqs.json',
  'testimonials.json',
  'gallery.json',
  'careers.json',
  'homepageCms.json',
  'dealers.json',
  'distributors.json',
  'contacts.json',
  'subscribers.json',
  'careerApplications.json'
];

filesToSeed.forEach(file => {
  const filePath = path.join(DB_DIR, file);
  if (!fs.existsSync(filePath)) {
    writeJson(file, getInitialData(file));
  }
});

// Mock collection operations
class MockCollection {
  filename: string;

  constructor(filename: string) {
    this.filename = filename;
  }

  private getData() {
    return readJson(this.filename);
  }

  private saveData(data: any[]) {
    writeJson(this.filename, data);
  }

  async findMany(args?: { where?: any; take?: number; orderBy?: any }) {
    let data = this.getData();

    if (args?.where) {
      data = data.filter(item => {
        for (const key in args.where) {
          const val = args.where[key];
          // Support simple matches and object matches (like { equals: val })
          if (typeof val === 'object' && val !== null) {
            if ('equals' in val && item[key] !== val.equals) return false;
            if ('in' in val && !val.in.includes(item[key])) return false;
          } else {
            if (item[key] !== val) return false;
          }
        }
        return true;
      });
    }

    if (args?.orderBy) {
      const orderKeys = Object.keys(args.orderBy);
      if (orderKeys.length > 0) {
        const key = orderKeys[0];
        const dir = args.orderBy[key];
        data.sort((a, b) => {
          if (a[key] < b[key]) return dir === 'asc' ? -1 : 1;
          if (a[key] > b[key]) return dir === 'asc' ? 1 : -1;
          return 0;
        });
      }
    }

    if (args?.take !== undefined) {
      data = data.slice(0, args.take);
    }

    return data;
  }

  async findFirst(args?: { where?: any }) {
    const list = await this.findMany(args);
    return list.length > 0 ? list[0] : null;
  }

  async findUnique(args: { where: any }) {
    return this.findFirst(args);
  }

  async create(args: { data: any }) {
    const data = this.getData();
    const newItem = {
      id: args.data.id || `${this.filename.split('.')[0]}-${crypto.randomBytes(4).toString('hex')}`,
      ...args.data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    data.push(newItem);
    this.saveData(data);
    return newItem;
  }

  async update(args: { where: any; data: any }) {
    const data = this.getData();
    let updatedItem: any = null;

    const updatedData = data.map(item => {
      let matches = true;
      for (const key in args.where) {
        if (item[key] !== args.where[key]) {
          matches = false;
          break;
        }
      }

      if (matches) {
        updatedItem = {
          ...item,
          ...args.data,
          updatedAt: new Date().toISOString(),
        };
        return updatedItem;
      }
      return item;
    });

    if (!updatedItem) {
      throw new Error(`Record to update not found in ${this.filename}`);
    }

    this.saveData(updatedData);
    return updatedItem;
  }

  async delete(args: { where: any }) {
    const data = this.getData();
    let deletedItem: any = null;

    const filteredData = data.filter(item => {
      let matches = true;
      for (const key in args.where) {
        if (item[key] !== args.where[key]) {
          matches = false;
          break;
        }
      }

      if (matches) {
        deletedItem = item;
        return false;
      }
      return true;
    });

    if (!deletedItem) {
      throw new Error(`Record to delete not found in ${this.filename}`);
    }

    this.saveData(filteredData);
    return deletedItem;
  }

  async count(args?: { where?: any }) {
    const list = await this.findMany(args);
    return list.length;
  }
}

// Mock database instance matching Prisma's API names
export const mockDb = {
  user: new MockCollection('users.json'),
  product: new MockCollection('products.json'),
  category: new MockCollection('categories.json'),
  blog: new MockCollection('blogs.json'),
  faq: new MockCollection('faqs.json'),
  testimonial: new MockCollection('testimonials.json'),
  gallery: new MockCollection('gallery.json'),
  careerOpening: new MockCollection('careers.json'),
  careerApplication: new MockCollection('careerApplications.json'),
  dealerRequest: new MockCollection('dealers.json'),
  distributorRequest: new MockCollection('distributors.json'),
  contactMessage: new MockCollection('contacts.json'),
  subscriber: new MockCollection('subscribers.json'),
  homepageCMS: new MockCollection('homepageCms.json'),
  order: new MockCollection('orders.json'),
};
