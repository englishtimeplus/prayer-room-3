"use client"

import { useEffect, useState, useRef } from "react"
import { Heart, MessageCircle, Send, Smile, MoreHorizontal, Edit, Trash2, Flag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Picker from "@emoji-mart/react"

interface CommentItem {
  id: string
  content: string
  userId: string
  postId: string
  parentId?: string
  likesCount: number
  isLiked: boolean
  createdAt: string
  user: {
    id: string
    name: string
    image?: string
  }
  replies?: CommentItem[]
}

interface PostViewCommentProps {
  postId: string
  currentUserId?: string
}

export default function PostViewComment({ postId, currentUserId }: PostViewCommentProps) {
  const [comments, setComments] = useState<CommentItem[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState("")
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [showReplyEmojiPicker, setShowReplyEmojiPicker] = useState(false)
  const [emojiPickerPosition, setEmojiPickerPosition] = useState({ top: 0, left: 0 })
  const [editingComment, setEditingComment] = useState<string | null>(null)
  const [editContent, setEditContent] = useState("")
  
  const commentTextareaRef = useRef<HTMLTextAreaElement>(null)
  const replyTextareaRef = useRef<HTMLTextAreaElement>(null)
  const emojiButtonRef = useRef<HTMLButtonElement>(null)
  const replyEmojiButtonRef = useRef<HTMLButtonElement>(null)
  
  const fetchComments = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/comment/list?postId=${postId}`)
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setComments(data.comments as CommentItem[])
        }
      }
    } catch (error) {
      console.error("Error fetching comments:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (postId) {
      fetchComments()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId])

  const handleCommentSubmit = async () => {
    if (!newComment.trim()) return
    setSubmitting(true)
    try {
      const response = await fetch('/api/comment/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newComment, postId }),
      })
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setNewComment("")
          fetchComments()
        }
      }
    } catch (error) {
      console.error('Error creating comment:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleReplySubmit = async (parentId: string) => {
    if (!replyContent.trim()) return
    setSubmitting(true)
    try {
      const response = await fetch('/api/comment/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: replyContent, postId, parentId }),
      })
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setReplyContent("")
          setReplyingTo(null)
          fetchComments()
        }
      }
    } catch (error) {
      console.error('Error creating reply:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCommentEdit = async (commentId: string) => {
    if (!editContent.trim()) return
    setSubmitting(true)
    try {
      const response = await fetch('/api/comment/edit', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commentId, content: editContent }),
      })
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setEditingComment(null)
          setEditContent("")
          fetchComments()
        }
      }
    } catch (error) {
      console.error('Error editing comment:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCommentDelete = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment?')) return
    setSubmitting(true)
    try {
      const response = await fetch('/api/comment/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commentId }),
      })
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          fetchComments()
        }
      }
    } catch (error) {
      console.error('Error deleting comment:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCommentReport = async (commentId: string) => {
    // Implement report functionality
    console.log('Reporting comment:', commentId)
  }

  const handleCommentLike = async (commentId: string) => {
    try {
      const response = await fetch('/api/comment/like', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commentId }),
      })
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setComments(prev => updateCommentLikes(prev, commentId, data.liked as boolean))
        }
      }
    } catch (error) {
      console.error('Error toggling comment like:', error)
    }
  }

  const updateCommentLikes = (items: CommentItem[], commentId: string, liked: boolean): CommentItem[] => {
    return items.map(item => {
      if (item.id === commentId) {
        return {
          ...item,
          isLiked: liked,
          likesCount: liked ? item.likesCount + 1 : item.likesCount - 1,
        }
      }
      if (item.replies && item.replies.length > 0) {
        return { ...item, replies: updateCommentLikes(item.replies, commentId, liked) }
      }
      return item
    })
  }

  const handleEmojiButtonClick = (isReply: boolean = false) => {
    const buttonRef = isReply ? replyEmojiButtonRef : emojiButtonRef
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      const windowWidth = window.innerWidth
      const pickerWidth = 350 // Approximate emoji picker width
      
      setEmojiPickerPosition({
        top: rect.top - 350, // Position above the button
        left: Math.min(Math.max(rect.left + rect.width / 2, pickerWidth / 2), windowWidth - pickerWidth / 2)
      })
    }
    
    if (isReply) {
      setShowReplyEmojiPicker(!showReplyEmojiPicker)
      setShowEmojiPicker(false)
    } else {
      setShowEmojiPicker(!showEmojiPicker)
      setShowReplyEmojiPicker(false)
    }
  }

  const renderComment = (comment: CommentItem, depth: number = 0) => (
    <div key={comment.id} className={`${depth > 0 ? 'ml-8 mt-3' : 'mt-4'} border-l-2 border-border/30 pl-4`}>
      <div className="flex space-x-3">
        <div className="w-8 h-8 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500 rounded-full flex items-center justify-center flex-shrink-0">
          {comment.user?.image ? (
            <img src={comment.user.image} alt={comment.user.name} className="w-full h-full rounded-full object-cover" />
          ) : (
            <span className="text-white text-xs font-semibold">
              {comment.user?.name?.[0]?.toUpperCase() || 'U'}
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span className="font-medium">@{comment.user?.name || 'Unknown'}</span>
              <span>•</span>
              <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {currentUserId === comment.userId ? (
                  <>
                    <DropdownMenuItem onClick={() => {
                      setEditingComment(comment.id)
                      setEditContent(comment.content)
                    }}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleCommentDelete(comment.id)} className="text-red-600">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </>
                ) : (
                  <DropdownMenuItem onClick={() => handleCommentReport(comment.id)}>
                    <Flag className="mr-2 h-4 w-4" />
                    Report
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          {editingComment === comment.id ? (
            <div className="mt-2">
              <Textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="min-h-[60px] text-sm"
              />
              <div className="flex space-x-2 mt-2">
                <Button size="sm" onClick={() => handleCommentEdit(comment.id)} disabled={submitting || !editContent.trim()}>
                  Save
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setEditingComment(null)
                    setEditContent("")
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-sm text-foreground leading-relaxed">{comment.content}</p>
          )}
          
          <div className="flex items-center space-x-4 mt-2 text-muted-foreground">
            <button
              onClick={() => handleCommentLike(comment.id)}
              className={`flex items-center space-x-1 hover:text-foreground transition-colors ${comment.isLiked ? 'text-red-500' : ''}`}
            >
              <Heart className={`w-3 h-3 ${comment.isLiked ? 'fill-current' : ''}`} />
              <span className="text-xs">{comment.likesCount}</span>
            </button>
            <button
              onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
              className="flex items-center space-x-1 hover:text-foreground transition-colors"
            >
              <MessageCircle className="w-3 h-3" />
              <span className="text-xs">Reply</span>
            </button>
          </div>
          {replyingTo === comment.id && (
                <div className="relative">
              <Textarea
                ref={replyTextareaRef}
                placeholder="Write a reply..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                className="min-h-[60px] text-sm"
              />
              <button
                ref={replyEmojiButtonRef}
                type="button"
                onClick={() => handleEmojiButtonClick(true)}
                className="absolute right-2 top-2 p-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Smile className="w-4 h-4" />
              </button>
              <div className="flex space-x-2">
                <Button size="sm" onClick={() => handleReplySubmit(comment.id)} disabled={submitting || !replyContent.trim()}>
                  Reply
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setReplyingTo(null)
                    setReplyContent("")
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-2">
              {comment.replies.map(reply => renderComment(reply, depth + 1))}
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <section className="mt-6">
      <h2 className="text-base font-semibold mb-3">댓글 ({comments.length})</h2>
      <div className="border border-border rounded-lg">
        <div className="p-4">
          {loading ? (
            <div className="text-center text-muted-foreground py-6">Loading comments...</div>
          ) : comments.length === 0 ? (
            <div className="text-center text-muted-foreground py-6">No comments yet. Be the first to comment!</div>
          ) : (
            <div className="space-y-1">{comments.map(c => renderComment(c))}</div>
          )}
        </div>
        <div className="p-4 border-t border-border">
        <div className="relative">
            <Textarea
              ref={commentTextareaRef}
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-[72px] flex-1"
            />
               <button
                ref={emojiButtonRef}
                type="button"
                onClick={() => handleEmojiButtonClick()}
                className="absolute right-2 top-2 p-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Smile className="w-4 h-4" />
              </button>
            <Button onClick={handleCommentSubmit} disabled={submitting || !newComment.trim()} className="flex items-center space-x-2">
              <Send className="w-4 h-4" />
              <span>Comment</span>
            </Button>
          </div>
        </div>
          {/* Emoji Picker */}
          {showEmojiPicker && (
          <div
            className="fixed z-50"
            style={{
              top: emojiPickerPosition.top,
              left: emojiPickerPosition.left,
            }}
          >
            <Picker
              onEmojiSelect={(emoji: any) => {
                setNewComment((prev) => prev + emoji.native)
                commentTextareaRef.current?.focus()
                setShowEmojiPicker(false)
              }}
            />
          </div>
        )}

        {/* Reply Emoji Picker */}
        {showReplyEmojiPicker && (
          <div
            className="fixed z-50"
            style={{
              top: emojiPickerPosition.top,
              left: emojiPickerPosition.left,
            }}
          >
            <Picker
              onEmojiSelect={(emoji: any) => {
                setReplyContent((prev) => prev + emoji.native)
                replyTextareaRef.current?.focus()
                setShowReplyEmojiPicker(false)
              }}
            />
          </div>
        )}
      </div>
    </section>
  )
}


