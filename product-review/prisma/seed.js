// Seed the database with sample users and reviews.
// Run with: node prisma/seed.js  (or via npm run db:seed)
//
// Seeded credentials (for testing Task 1 login):
//   alice@example.com / password123
//   bob@example.com   / password123

import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const hash = await bcrypt.hash('password123', 10)

  const alice = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: { name: 'Alice', email: 'alice@example.com', passwordHash: hash },
  })

  const bob = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: { name: 'Bob', email: 'bob@example.com', passwordHash: hash },
  })

  const reviewCount = await prisma.review.count()
  if (reviewCount === 0) {
    await prisma.review.createMany({
      data: [
        {
          productTitle: 'Essence Mascara Lash Princess',
          reviewText: 'A mind-bending product. Every time reveals something new.',
          rating: 5,
          userId: alice.id,
        },
        {
          productTitle: 'Calvin Klein CK One',
          reviewText: 'Changed body odour refreshingly.',
          rating: 5,
          userId: alice.id,
        },
        {
          productTitle: 'Chanel Coco Noir Eau De',
          reviewText: 'Stunning and emotionally complex. The perfume is incredible.',
          rating: 4,
          userId: bob.id,
        },
      ],
    })
  }

  console.log('Database seeded.')
  console.log('  alice@example.com / password123')
  console.log('  bob@example.com   / password123')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
