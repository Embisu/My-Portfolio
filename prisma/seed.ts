import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    // 1. Site Config
    await prisma.siteConfig.create({
        data: {
            heroTitle: "PhanD.com",
            slogan: "Solutions Architect & Full-Stack Developer",
            aboutMe: "I build high-performance web applications with a focus on SEO and User Experience.",
            footerText: "© 2026 PhanD. All rights reserved.",
            socialLinks: JSON.stringify({
                github: "https://github.com/phand",
                linkedin: "https://linkedin.com/in/phand",
                facebook: "https://facebook.com/phand"
            })
        }
    })

    // 2. Categories
    const seoCat = await prisma.category.create({
        data: { name: 'SEO', slug: 'seo', type: 'BLOG' }
    })
    const neuroCat = await prisma.category.create({
        data: { name: 'Neuromarketing', slug: 'neuromarketing', type: 'BLOG' }
    })
    const dataCat = await prisma.category.create({
        data: { name: 'Data Analyst', slug: 'data-analyst', type: 'BLOG' }
    })
    const hueFoodCat = await prisma.category.create({
        data: { name: 'Hue Food', slug: 'hue-food', type: 'FOOD' }
    })
    const daNangFoodCat = await prisma.category.create({
        data: { name: 'Da Nang Food', slug: 'da-nang-food', type: 'FOOD' }
    })

    // 3. Blog Posts
    await prisma.post.create({
        data: {
            title: 'Top 10 SEO Strategies for 2026',
            slug: 'top-10-seo-strategies-2026',
            summary: 'Learn the latest SEO techniques to dominate search rankings.',
            content: '<p>Content about SEO...</p>',
            categoryId: seoCat.id
        }
    })

    await prisma.post.create({
        data: {
            title: 'Understanding Neuromarketing',
            slug: 'understanding-neuromarketing',
            summary: 'How to use neuroscience to influence consumer behavior.',
            content: '<p>Content about Neuromarketing...</p>',
            categoryId: neuroCat.id
        }
    })

    await prisma.post.create({
        data: {
            title: 'Data Analysis with Python',
            slug: 'data-analysis-python',
            summary: 'A beginner guide to data analysis using Python.',
            content: '<p>Content about Data Analysis...</p>',
            categoryId: dataCat.id
        }
    })

    // 4. Food Reviews
    await prisma.foodReview.create({
        data: {
            shopName: 'Bún Bò Huế Bà Thảo',
            dishType: 'Bún Bò Huế',
            address: '123 Le Loi, Hue',
            rating: 9.5,
            reviewDetail: '<p>Best Bun Bo Hue in town! The broth is amazing.</p>',
            images: JSON.stringify(['https://placehold.co/600x400', 'https://placehold.co/600x400']),
            visitedAt: new Date(),
            categoryId: hueFoodCat.id
        }
    })

    await prisma.foodReview.create({
        data: {
            shopName: 'Cơm Hến Hoa Đông',
            dishType: 'Cơm Hến',
            address: 'Vy Da, Hue',
            rating: 8.8,
            reviewDetail: '<p>Authentic Com Hen with great spicy flavor.</p>',
            images: JSON.stringify(['https://placehold.co/600x400']),
            visitedAt: new Date(),
            categoryId: hueFoodCat.id
        }
    })

    await prisma.foodReview.create({
        data: {
            shopName: 'Mì Quảng 1A',
            dishType: 'Mì Quảng',
            address: '1A Hai Phong, Da Nang',
            rating: 9.0,
            reviewDetail: '<p>Delicious Mi Quang with fresh vegetables.</p>',
            images: JSON.stringify(['https://placehold.co/600x400']),
            visitedAt: new Date(),
            categoryId: daNangFoodCat.id
        }
    })

    await prisma.foodReview.create({
        data: {
            shopName: 'Bánh Canh Cá Lóc',
            dishType: 'Bánh Canh',
            address: 'Hue City',
            rating: 8.5,
            reviewDetail: '<p>Great for breakfast.</p>',
            images: JSON.stringify(['https://placehold.co/600x400']),
            visitedAt: new Date(),
            categoryId: hueFoodCat.id
        }
    })

    await prisma.foodReview.create({
        data: {
            shopName: 'Chè Hẻm',
            dishType: 'Chè',
            address: 'Hung Vuong, Hue',
            rating: 9.2,
            reviewDetail: '<p>Sweet and refreshing.</p>',
            images: JSON.stringify(['https://placehold.co/600x400']),
            visitedAt: new Date(),
            categoryId: hueFoodCat.id
        }
    })

    // 5. Projects
    await prisma.project.create({
        data: {
            title: 'E-commerce Platform',
            role: 'Full Stack Developer',
            solution: 'Next.js + Shopify',
            result: 'Increased sales by 50%',
            technologies: JSON.stringify(['Next.js', 'React', 'Node.js']),
            images: JSON.stringify(['https://placehold.co/800x600']),
            featured: true
        }
    })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
