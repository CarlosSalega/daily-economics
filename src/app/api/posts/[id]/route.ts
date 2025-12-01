import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAuth } from "@/lib/auth-middleware"
import { postSchema } from "@/lib/validations"
import { slugify } from "@/lib/utils"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params

    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        images: true,
        _count: {
          select: {
            views: true,
            comments: true,
          },
        },
      },
    })

    if (!post) {
      return NextResponse.json({ error: "Post no encontrado" }, { status: 404 })
    }

    return NextResponse.json({ post })
  } catch (error) {
    console.error("Error fetching post:", error)
    return NextResponse.json({ error: "Error al obtener post" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth(request, ["ADMIN", "COLLABORATOR"])
    const { id } = await params

    const body = await request.json()
    const { title, content, status, images } = body

    const validated = postSchema.parse({ title, content, status })

    const existingPost = await prisma.post.findUnique({
      where: { id },
    })

    if (!existingPost) {
      return NextResponse.json({ error: "Post no encontrado" }, { status: 404 })
    }

    
    if (user.role !== "ADMIN" && existingPost.authorId !== user.id) {
      return NextResponse.json({ error: "No tienes permisos para editar este post" }, { status: 403 })
    }

    const slug = slugify(validated.title)

    
    if (slug !== existingPost.slug) {
      const slugExists = await prisma.post.findUnique({
        where: { slug },
      })

      if (slugExists) {
        return NextResponse.json({ error: "Ya existe un post con ese título" }, { status: 400 })
      }
    }

    
    if (images) {
      await prisma.postImage.deleteMany({
        where: { postId: id },
      })
    }

    const post = await prisma.post.update({
      where: { id },
      data: {
        title: validated.title,
        slug,
        content: validated.content,
        status: validated.status,
        images: images?.length
          ? {
              create: images.map((url: string) => ({ url })),
            }
          : undefined,
      },
      include: {
        images: true,
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json({ post })
  } catch (error) {
    console.error("Error updating post:", error)
    return NextResponse.json({ error: "Error al actualizar post" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth(request, ["ADMIN", "COLLABORATOR"])
    const { id } = await params

    const existingPost = await prisma.post.findUnique({
      where: { id },
    })

    if (!existingPost) {
      return NextResponse.json({ error: "Post no encontrado" }, { status: 404 })
    }

    
    if (user.role !== "ADMIN" && existingPost.authorId !== user.id) {
      return NextResponse.json({ error: "No tienes permisos para eliminar este post" }, { status: 403 })
    }

    await prisma.post.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting post:", error)
    return NextResponse.json({ error: "Error al eliminar post" }, { status: 500 })
  }
}
