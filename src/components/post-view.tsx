"use client"

import { useRouter } from "next/navigation"
import PostViewComment from "@/components/post-view-comment"
import Image from "next/image"
import { ScrollArea } from "@radix-ui/react-scroll-area"
import { ScrollBar } from "./ui/scroll-area"

interface PostUser {
  id: string
  name: string
  image?: string
}

export interface PostDetail {
  id: string
  content: string
  images?: string[]
  backgroundType: "gradient" | "solid"
  backgroundColor: string
  replySetting: string
  createdAt: string
  likesCount: number
  isLiked: boolean
  commentsCount: number
  repostCount: number
  shareCount: number
  isRepost: boolean
  originalPostId?: string
  user: PostUser
}

interface PostViewProps {
  data: PostDetail
}

export default function PostView({ data }: PostViewProps) {
  const router = useRouter()

  const handleCopyLink = async () => {
    try {
      const url = `${window.location.origin}/post/${data.id}`
      await navigator.clipboard.writeText(url)
      alert("링크가 복사되었습니다!")
    } catch (err) {
      alert("링크 복사에 실패했습니다.")
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => router.back()} className="text-sm text-muted-foreground hover:text-foreground">
          ← Back
        </button>
        
      </div>

      <article className="border border-border rounded-lg p-4">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
          <span>@{data.user?.name || "Unknown"}</span>
          <span>•</span>
          <span>{new Date(data.createdAt).toLocaleString()}</span>
        </div>
        
        <div className={`rounded-lg p-4 shadow-sm mb-4 ${data.backgroundType === "gradient" ? `bg-gradient-to-br ${data.backgroundColor}` : data.backgroundColor}`}>
          <p className={`text-sm leading-relaxed ${data.backgroundColor === 'bg-white' ? 'text-black' : 'text-white'}`}>
            {data.content}
          </p>
        </div>
        <div className="mb-4 w-96">
        {data.images && data.images.length > 0 && (
          <ScrollArea className="w-full rounded-md border">
          <div className="flex w-max space-x-4 p-4">
            {data.images.map((image, index) => (
              <div key={`${image}-${index}`} className="flex-shrink-0">
                <Image
                  src={image}
                  alt={`Post image ${index + 1}`}
                  className="w-32 h-32 rounded-lg object-cover"
                  width={128}
                  height={128}
                />
              </div>
            ))}
          </div>
          <ScrollBar
            orientation="horizontal"
            className="h-2 bg-transparent hover:bg-muted-foreground/20 rounded-full transition-colors"
          >
            <div className="bg-muted-foreground rounded-full h-full" />
          </ScrollBar>
        </ScrollArea>
        
          )}
          </div>
      </article>
    </div>
  )
}


