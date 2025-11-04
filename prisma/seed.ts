import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create Admin User
  console.log('👤 Creating admin user...')
  const adminPassword = await bcrypt.hash('Barcelona3', 10)

  const admin = await prisma.user.upsert({
    where: { phoneNumber: '+420777447464' },
    update: {},
    create: {
      phoneNumber: '+420777447464',
      phoneNormalized: '+420777447464',
      email: 'admin@platform.com',
      passwordHash: adminPassword,
      name: 'Admin User',
      role: 'ADMIN',
      phoneVerified: true,
      emailVerified: true,
    },
  })

  console.log(`✅ Admin user created: ${admin.phoneNumber}`)

  // Create Services (95 services as per specification)
  console.log('🛠️  Creating services...')

  const services = [
    // ESCORT SERVICES (28 items)
    { name: 'Classic Sex', nameEn: 'Classic Sex', category: 'ESCORT', icon: 'Heart', order: 1 },
    { name: 'Oral without Condom', nameEn: 'Oral without Condom', category: 'ESCORT', icon: 'Circle', order: 2 },
    { name: 'Oral with Condom', nameEn: 'Oral with Condom', category: 'ESCORT', icon: 'Circle', order: 3 },
    { name: '69 Position', nameEn: '69 Position', category: 'ESCORT', icon: 'Heart', order: 4 },
    { name: 'French Kissing', nameEn: 'French Kissing', category: 'ESCORT', icon: 'Heart', order: 5 },
    { name: 'Girlfriend Experience (GFE)', nameEn: 'Girlfriend Experience (GFE)', category: 'ESCORT', icon: 'Heart', order: 6 },
    { name: 'Anal Sex', nameEn: 'Anal Sex', category: 'ESCORT', icon: 'Circle', order: 7 },
    { name: 'Multiple Positions', nameEn: 'Multiple Positions', category: 'ESCORT', icon: 'Shuffle', order: 8 },
    { name: 'Sex Toys', nameEn: 'Sex Toys', category: 'ESCORT', icon: 'Package', order: 9 },
    { name: 'Striptease', nameEn: 'Striptease', category: 'ESCORT', icon: 'Music', order: 10 },
    { name: 'Body Massage', nameEn: 'Body Massage', category: 'ESCORT', icon: 'Hand', order: 11 },
    { name: 'Threesome', nameEn: 'Threesome', category: 'ESCORT', icon: 'Users', order: 12 },
    { name: 'Couple Service', nameEn: 'Couple Service', category: 'ESCORT', icon: 'Users', order: 13 },
    { name: 'Overnight Stays', nameEn: 'Overnight Stays', category: 'ESCORT', icon: 'Moon', order: 14 },
    { name: 'Travel Companion', nameEn: 'Travel Companion', category: 'ESCORT', icon: 'Plane', order: 15 },
    { name: 'Video Calls', nameEn: 'Video Calls', category: 'ESCORT', icon: 'Video', order: 16 },
    { name: 'Photo Sales', nameEn: 'Photo Sales', category: 'ESCORT', icon: 'Camera', order: 17 },
    { name: 'Lingerie Modeling', nameEn: 'Lingerie Modeling', category: 'ESCORT', icon: 'Image', order: 18 },
    { name: 'Role Play', nameEn: 'Role Play', category: 'ESCORT', icon: 'Drama', order: 19 },
    { name: 'Domination', nameEn: 'Domination', category: 'ESCORT', icon: 'Zap', order: 20 },
    { name: 'Submission', nameEn: 'Submission', category: 'ESCORT', icon: 'User', order: 21 },
    { name: 'Foot Fetish', nameEn: 'Foot Fetish', category: 'ESCORT', icon: 'Footprints', order: 22 },
    { name: 'Lactation', nameEn: 'Lactation', category: 'ESCORT', icon: 'Droplet', order: 23 },
    { name: 'Pregnant Services', nameEn: 'Pregnant Services', category: 'ESCORT', icon: 'Baby', order: 24 },
    { name: 'Plus-Size Services', nameEn: 'Plus-Size Services', category: 'ESCORT', icon: 'Heart', order: 25 },
    { name: 'Mature Services', nameEn: 'Mature Services', category: 'ESCORT', icon: 'User', order: 26 },
    { name: 'Luxury Services', nameEn: 'Luxury Services', category: 'ESCORT', icon: 'Star', order: 27 },
    { name: 'Disability-Friendly', nameEn: 'Disability-Friendly', category: 'ESCORT', icon: 'Heart', order: 28 },

    // MASSAGE SERVICES (16 items)
    { name: 'Classic Massage', nameEn: 'Classic Massage', category: 'MASSAGE', icon: 'Hand', order: 100 },
    { name: 'Tantra Massage', nameEn: 'Tantra Massage', category: 'MASSAGE', icon: 'Sparkles', order: 101 },
    { name: 'Nuru Massage', nameEn: 'Nuru Massage', category: 'MASSAGE', icon: 'Droplet', order: 102 },
    { name: 'Thai Massage', nameEn: 'Thai Massage', category: 'MASSAGE', icon: 'Hand', order: 103 },
    { name: 'Sports Massage', nameEn: 'Sports Massage', category: 'MASSAGE', icon: 'Dumbbell', order: 104 },
    { name: 'Lymphatic Massage', nameEn: 'Lymphatic Massage', category: 'MASSAGE', icon: 'Activity', order: 105 },
    { name: 'Four-Hand Massage', nameEn: 'Four-Hand Massage', category: 'MASSAGE', icon: 'Users', order: 106 },
    { name: 'Erotic Massage', nameEn: 'Erotic Massage', category: 'MASSAGE', icon: 'Heart', order: 107 },
    { name: 'Body-to-Body Massage', nameEn: 'Body-to-Body Massage', category: 'MASSAGE', icon: 'Heart', order: 108 },
    { name: 'Happy Ending', nameEn: 'Happy Ending', category: 'MASSAGE', icon: 'Smile', order: 109 },
    { name: 'Prostate Massage', nameEn: 'Prostate Massage', category: 'MASSAGE', icon: 'Circle', order: 110 },
    { name: 'Couples Massage', nameEn: 'Couples Massage', category: 'MASSAGE', icon: 'Users', order: 111 },
    { name: 'Naked Massage', nameEn: 'Naked Massage', category: 'MASSAGE', icon: 'Heart', order: 112 },
    { name: 'Oil Massage', nameEn: 'Oil Massage', category: 'MASSAGE', icon: 'Droplet', order: 113 },
    { name: 'Full-Body Massage', nameEn: 'Full-Body Massage', category: 'MASSAGE', icon: 'User', order: 114 },
    { name: 'Relaxation Massage', nameEn: 'Relaxation Massage', category: 'MASSAGE', icon: 'Cloud', order: 115 },

    // EXTRA SERVICES FOR MASSEUSES (7 items)
    { name: 'Shower Together', nameEn: 'Shower Together', category: 'MASSAGE_EXTRA', icon: 'Droplets', order: 200 },
    { name: 'Jacuzzi', nameEn: 'Jacuzzi', category: 'MASSAGE_EXTRA', icon: 'Bath', order: 201 },
    { name: 'Sauna', nameEn: 'Sauna', category: 'MASSAGE_EXTRA', icon: 'Flame', order: 202 },
    { name: 'Private Parking', nameEn: 'Private Parking', category: 'MASSAGE_EXTRA', icon: 'ParkingCircle', order: 203 },
    { name: 'Outcall Available', nameEn: 'Outcall Available', category: 'MASSAGE_EXTRA', icon: 'MapPin', order: 204 },
    { name: 'Hotel Visits', nameEn: 'Hotel Visits', category: 'MASSAGE_EXTRA', icon: 'Hotel', order: 205 },
    { name: 'Home Visits', nameEn: 'Home Visits', category: 'MASSAGE_EXTRA', icon: 'Home', order: 206 },

    // BDSM SERVICES (14 items)
    { name: 'Bondage', nameEn: 'Bondage', category: 'BDSM', icon: 'Link', order: 300 },
    { name: 'Discipline', nameEn: 'Discipline', category: 'BDSM', icon: 'Scale', order: 301 },
    { name: 'Domination', nameEn: 'Domination', category: 'BDSM', icon: 'Crown', order: 302 },
    { name: 'Submission', nameEn: 'Submission', category: 'BDSM', icon: 'User', order: 303 },
    { name: 'Sadism', nameEn: 'Sadism', category: 'BDSM', icon: 'Zap', order: 304 },
    { name: 'Masochism', nameEn: 'Masochism', category: 'BDSM', icon: 'Heart', order: 305 },
    { name: 'Role Play BDSM', nameEn: 'Role Play BDSM', category: 'BDSM', icon: 'Drama', order: 306 },
    { name: 'Spanking', nameEn: 'Spanking', category: 'BDSM', icon: 'Hand', order: 307 },
    { name: 'Wax Play', nameEn: 'Wax Play', category: 'BDSM', icon: 'Flame', order: 308 },
    { name: 'Electrostimulation', nameEn: 'Electrostimulation', category: 'BDSM', icon: 'Zap', order: 309 },
    { name: 'Fetish Clothing', nameEn: 'Fetish Clothing', category: 'BDSM', icon: 'Shirt', order: 310 },
    { name: 'Foot Worship', nameEn: 'Foot Worship', category: 'BDSM', icon: 'Footprints', order: 311 },
    { name: 'Humiliation', nameEn: 'Humiliation', category: 'BDSM', icon: 'MessageSquare', order: 312 },
    { name: 'Chastity Play', nameEn: 'Chastity Play', category: 'BDSM', icon: 'Lock', order: 313 },

    // ONLINE SERVICES (30 items)
    { name: 'Video Calls Online', nameEn: 'Video Calls Online', category: 'ONLINE', icon: 'Video', order: 400 },
    { name: 'Phone Sex', nameEn: 'Phone Sex', category: 'ONLINE', icon: 'Phone', order: 401 },
    { name: 'Sexting', nameEn: 'Sexting', category: 'ONLINE', icon: 'MessageSquare', order: 402 },
    { name: 'Custom Videos', nameEn: 'Custom Videos', category: 'ONLINE', icon: 'Video', order: 403 },
    { name: 'Custom Photos', nameEn: 'Custom Photos', category: 'ONLINE', icon: 'Camera', order: 404 },
    { name: 'Live Streaming', nameEn: 'Live Streaming', category: 'ONLINE', icon: 'Radio', order: 405 },
    { name: 'Cam Shows', nameEn: 'Cam Shows', category: 'ONLINE', icon: 'Webcam', order: 406 },
    { name: 'Snapchat Premium', nameEn: 'Snapchat Premium', category: 'ONLINE', icon: 'Ghost', order: 407 },
    { name: 'OnlyFans', nameEn: 'OnlyFans', category: 'ONLINE', icon: 'Star', order: 408 },
    { name: 'Telegram Premium', nameEn: 'Telegram Premium', category: 'ONLINE', icon: 'Send', order: 409 },
    { name: 'Private Content Sales', nameEn: 'Private Content Sales', category: 'ONLINE', icon: 'Lock', order: 410 },
    { name: 'Girlfriend Experience Online', nameEn: 'Girlfriend Experience Online', category: 'ONLINE', icon: 'Heart', order: 411 },
    { name: 'Domination Online', nameEn: 'Domination Online', category: 'ONLINE', icon: 'Crown', order: 412 },
    { name: 'Submission Online', nameEn: 'Submission Online', category: 'ONLINE', icon: 'User', order: 413 },
    { name: 'Foot Fetish Content', nameEn: 'Foot Fetish Content', category: 'ONLINE', icon: 'Footprints', order: 414 },
    { name: 'Lingerie Photos', nameEn: 'Lingerie Photos', category: 'ONLINE', icon: 'Image', order: 415 },
    { name: 'Nude Photos', nameEn: 'Nude Photos', category: 'ONLINE', icon: 'Image', order: 416 },
    { name: 'Explicit Videos', nameEn: 'Explicit Videos', category: 'ONLINE', icon: 'Video', order: 417 },
    { name: 'Masturbation Videos', nameEn: 'Masturbation Videos', category: 'ONLINE', icon: 'Video', order: 418 },
    { name: 'Squirting Videos', nameEn: 'Squirting Videos', category: 'ONLINE', icon: 'Droplet', order: 419 },
    { name: 'Anal Play Videos', nameEn: 'Anal Play Videos', category: 'ONLINE', icon: 'Video', order: 420 },
    { name: 'Toy Play Videos', nameEn: 'Toy Play Videos', category: 'ONLINE', icon: 'Package', order: 421 },
    { name: 'Lesbian Content', nameEn: 'Lesbian Content', category: 'ONLINE', icon: 'Users', order: 422 },
    { name: 'Threesome Content', nameEn: 'Threesome Content', category: 'ONLINE', icon: 'Users', order: 423 },
    { name: 'Roleplay Videos', nameEn: 'Roleplay Videos', category: 'ONLINE', icon: 'Drama', order: 424 },
    { name: 'JOI Videos', nameEn: 'JOI Videos (Jerk-Off Instruction)', category: 'ONLINE', icon: 'Video', order: 425 },
    { name: 'Dick Rating', nameEn: 'Dick Rating', category: 'ONLINE', icon: 'Star', order: 426 },
    { name: 'Custom Requests', nameEn: 'Custom Requests', category: 'ONLINE', icon: 'MessageCircle', order: 427 },
    { name: 'Subscription Services', nameEn: 'Subscription Services', category: 'ONLINE', icon: 'CreditCard', order: 428 },
    { name: 'Pay-Per-View Content', nameEn: 'Pay-Per-View Content', category: 'ONLINE', icon: 'DollarSign', order: 429 },
  ]

  for (const service of services) {
    await prisma.service.upsert({
      where: { name: service.name },
      update: {},
      create: service as any,
    })
  }

  console.log(`✅ Created ${services.length} services`)

  console.log('✅ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
