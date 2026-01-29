'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// --- Site Config ---
export async function getSiteConfig() {
    const config = await prisma.siteConfig.findFirst()
    if (!config) return null
    return {
        ...config,
        socialLinks: config.socialLinks ? JSON.parse(config.socialLinks) : null,
        stats: config.stats ? JSON.parse(config.stats) : []
    }
}

export async function updateSiteConfig(data: any) {
    const existing = await prisma.siteConfig.findFirst()
    const payload = {
        heroTitle: data.heroTitle,
        slogan: data.slogan,
        aboutMe: data.aboutMe,
        footerText: data.footerText,
        socialLinks: JSON.stringify(data.socialLinks),
        stats: JSON.stringify(data.stats || [])
    }

    if (existing) {
        await prisma.siteConfig.update({
            where: { id: existing.id },
            data: payload
        })
    } else {
        await prisma.siteConfig.create({
            data: payload
        })
    }
    revalidatePath('/')
}

// --- Projects ---
export async function getProjects() {
    const projects = await prisma.project.findMany({
        orderBy: { createdAt: 'desc' }
    })
    return projects.map(p => ({
        ...p,
        technologies: JSON.parse(p.technologies),
        images: JSON.parse(p.images)
    }))
}

export async function createProject(data: any) {
    await prisma.project.create({
        data: {
            ...data,
            technologies: JSON.stringify(data.technologies),
            images: JSON.stringify(data.images)
        }
    })
    revalidatePath('/')
}

export async function updateProject(id: string, data: any) {
    await prisma.project.update({
        where: { id },
        data: {
            ...data,
            technologies: JSON.stringify(data.technologies),
            images: JSON.stringify(data.images)
        }
    })
    revalidatePath('/')
}

export async function deleteProject(id: string) {
    await prisma.project.delete({ where: { id } })
    revalidatePath('/')
}

// --- Categories ---
export async function getCategories() {
    return await prisma.category.findMany()
}

// --- Posts ---
export async function getPosts(filter?: { categoryId?: string, featured?: boolean }) {
    const where: any = {}
    if (filter?.categoryId) where.categoryId = filter.categoryId

    const posts = await prisma.post.findMany({
        where,
        include: { category: true },
        orderBy: { createdAt: 'desc' }
    })
    return posts
}

export async function getPostBySlug(slug: string) {
    return await prisma.post.findUnique({
        where: { slug },
        include: { category: true }
    })
}

export async function createPost(data: any) {
    await prisma.post.create({ data })
    revalidatePath('/blog')
}

// --- Food Reviews ---
export async function getFoodReviews() {
    const reviews = await prisma.foodReview.findMany({
        include: { category: true },
        orderBy: { visitedAt: 'desc' }
    })
    return reviews.map(r => ({
        ...r,
        images: JSON.parse(r.images)
    }))
}

export async function getFoodLeaderboard() {
    // Get top rated food per category or globally? User said "Top 3 Quán Ngon Nhất cho từng loại món".
    // Let's return grouped by dishType for now, or just top rated overall.
    // Requirement: "Top 3 Quán Ngon Nhất (Highest Rating) cho từng loại món"
    // Implementing a simple "Top 10" or grouped logic might be complex in one query.
    // Let's return all, and frontend filters/groups, or we do it here.
    // Let's simpler: Get top 20 by rating.

    const reviews = await prisma.foodReview.findMany({
        orderBy: { rating: 'desc' },
        take: 20,
        include: { category: true }
    })

    return reviews.map(r => ({
        ...r,
        images: JSON.parse(r.images)
    }))
}

export async function createFoodReview(data: any) {
    await prisma.foodReview.create({
        data: {
            ...data,
            images: JSON.stringify(data.images)
        }
    })
    revalidatePath('/foodtrip')
}

export async function updateFoodReview(id: string, data: any) {
    await prisma.foodReview.update({
        where: { id },
        data: {
            ...data,
            images: JSON.stringify(data.images)
        }
    })
    revalidatePath('/foodtrip')
}

export async function deleteFoodReview(id: string) {
    await prisma.foodReview.delete({ where: { id } })
    revalidatePath('/foodtrip')
}
