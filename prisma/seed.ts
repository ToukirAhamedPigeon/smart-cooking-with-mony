import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function seed() {
  try {
    console.log('Starting manual seed...');

    // Create Categories one by one
    const bengaliCat = await prisma.category.create({
      data: {
        nameEn: 'Bengali Cuisine',
        nameBn: 'বাংলা রান্না',
        slug: 'bengali-cuisine',
      },
    });
    console.log('Created Bengali category');

    const chineseCat = await prisma.category.create({
      data: {
        nameEn: 'Chinese Cuisine',
        nameBn: 'চাইনিজ রান্না',
        slug: 'chinese-cuisine',
      },
    });
    console.log('Created Chinese category');

    const italianCat = await prisma.category.create({
      data: {
        nameEn: 'Italian Cuisine',
        nameBn: 'ইতালিয়ান রান্না',
        slug: 'italian-cuisine',
      },
    });
    console.log('Created Italian category');

    const indianCat = await prisma.category.create({
      data: {
        nameEn: 'Indian Cuisine',
        nameBn: 'ইন্ডিয়ান রান্না',
        slug: 'indian-cuisine',
      },
    });
    console.log('Created Indian category');

    const dessertsCat = await prisma.category.create({
      data: {
        nameEn: 'Desserts & Baking',
        nameBn: 'ডেজার্ট ও বেকিং',
        slug: 'desserts-baking',
      },
    });
    console.log('Created Desserts category');

    const healthyCat = await prisma.category.create({
      data: {
        nameEn: 'Healthy Cooking',
        nameBn: 'স্বাস্থ্যকর রান্না',
        slug: 'healthy-cooking',
      },
    });
    console.log('Created Healthy category');

    // Create Course 1
    const biryani = await prisma.course.create({
      data: {
        titleEn: 'Authentic Bengali Biryani Masterclass',
        titleBn: 'প্রামাণিক বাংলা বিরিয়ানি মাস্টারক্লাস',
        slug: 'authentic-bengali-biryani',
        bannerImage: 'https://images.unsplash.com/photo-1563379091339-03b21a4c648e?w=1200',
        shortDescEn: 'Learn to cook the most aromatic and delicious Bengali style Biryani from scratch',
        shortDescBn: 'সবচেয়ে সুগন্ধি এবং সুস্বাদু বাংলা স্টাইলের বিরিয়ানি রান্না করতে শিখুন',
        detailDescEn: 'This comprehensive course will teach you all the secrets of authentic Bengali Biryani',
        detailDescBn: 'এই বিস্তৃত কোর্সটি আপনাকে প্রামাণিক বাংলা বিরিয়ানির সমস্ত গোপনীয়তা শেখাবে',
        termsEn: 'Lifetime access to course content',
        termsBn: 'কোর্স কন্টেন্টে আজীবন অ্যাক্সেস',
        price: 1499,
        discountedPrice: 999,
        categoryId: bengaliCat.id,
        isActive: true,
        relatedToIds: [],
      },
    });
    console.log('Created Biryani course');

    // Create Course 2
    const chinese = await prisma.course.create({
      data: {
        titleEn: 'Chinese Street Food at Home',
        titleBn: 'ঘরেই চাইনিজ স্ট্রিট ফুড',
        slug: 'chinese-street-food',
        bannerImage: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=1200',
        shortDescEn: 'Master the art of making delicious Chinese street food',
        shortDescBn: 'সুস্বাদু চাইনিজ স্ট্রিট ফুড তৈরির শিল্প আয়ত্ত করুন',
        detailDescEn: 'Learn to make dumplings, noodles, and more',
        detailDescBn: 'ডাম্পলিং, নুডলস এবং আরও অনেক কিছু তৈরি করতে শিখুন',
        termsEn: 'Lifetime access',
        termsBn: 'আজীবন অ্যাক্সেস',
        price: 1299,
        discountedPrice: 899,
        categoryId: chineseCat.id,
        isActive: true,
        relatedToIds: [],
      },
    });
    console.log('Created Chinese course');

    // Create Course 3
    const pasta = await prisma.course.create({
      data: {
        titleEn: 'Pasta Perfection: Italian Classics',
        titleBn: 'পাস্তা পারফেকশন: ইতালিয়ান ক্লাসিক',
        slug: 'pasta-perfection-italian',
        bannerImage: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=1200',
        shortDescEn: 'Create authentic Italian pasta dishes',
        shortDescBn: 'প্রামাণিক ইতালিয়ান পাস্তা ডিশ তৈরি করুন',
        detailDescEn: 'Master the art of fresh pasta making',
        detailDescBn: 'তাজা পাস্তা তৈরির শিল্প আয়ত্ত করুন',
        termsEn: 'Lifetime access',
        termsBn: 'আজীবন অ্যাক্সেস',
        price: 1599,
        discountedPrice: 1199,
        categoryId: italianCat.id,
        isActive: true,
        relatedToIds: [],
      },
    });
    console.log('Created Pasta course');

    // Update related courses
    await prisma.course.update({
      where: { id: biryani.id },
      data: {
        relatedToIds: [pasta.id, chinese.id],
      },
    });
    console.log('Updated related courses');

    // Create Admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await prisma.admin.create({
      data: {
        email: 'admin@smartcookingwithmony.com',
        password: hashedPassword,
      },
    });
    console.log('Created admin user');

    // Create Coupons
    await prisma.coupon.create({
      data: {
        code: 'WELCOME20',
        discount: 20,
        expiresAt: new Date('2025-12-31'),
        maxUses: 100,
        isActive: true,
      },
    });
    console.log('Created WELCOME20 coupon');

    await prisma.coupon.create({
      data: {
        code: 'FIRST10',
        discount: 10,
        expiresAt: new Date('2025-12-31'),
        maxUses: 50,
        isActive: true,
      },
    });
    console.log('Created FIRST10 coupon');

    console.log('\n✅ Seeding completed successfully!');
  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seed();