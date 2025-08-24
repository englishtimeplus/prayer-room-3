import '@/styles/styles.scss'

import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import Youtube from '@tiptap/extension-youtube' 
import Placeholder from '@tiptap/extension-placeholder'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Indent,
  Outdent,
  Split,
  Link as LinkIcon,
  Image as ImageIcon, 
  Strikethrough,
  Loader2,
  Undo, // Import Undo icon
  Redo, // Import Redo icon
} from 'lucide-react'
import { YoutubeIcon } from '@/components/icons'

import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { Separator } from '@/components/ui/separator'
import { PlaceholderTexts } from '@/lib/const'

export default function TiptapEditor({
  content,
  onUpdate,
}: {
  content: string
  onUpdate: (html: string) => void
}) {
  const fileInputRef = useRef<HTMLInputElement>(null) 
  const [isUploading, setIsUploading] = useState(false) // State to track upload status
  const [randomPlaceholder, setRandomPlaceholder] = useState('')

   // 컴포넌트 마운트 시 랜덤 플레이스홀더 선택
   useEffect(() => {
    const randomIndex = Math.floor(Math.random() * PlaceholderTexts.length);
    setRandomPlaceholder(PlaceholderTexts[randomIndex] ?? '');
  }, []);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Underline,
      Image,
      Youtube.configure({
        controls: false,
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
      }),
      Placeholder.configure({
        placeholder: randomPlaceholder || '내용을 입력하세요...',
        emptyEditorClass: 'is-editor-empty',
      }),
    ],
    content: content,
    onUpdate: ({ editor }) => {
      onUpdate(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class:
          'prose dark:prose-invert max-w-none prose-sm sm:prose-base lg:prose-lg xl:prose-2xl p-5 focus:outline-none',
        'data-placeholder': randomPlaceholder || '내용을 입력하세요...',
      },
    },
  }, [randomPlaceholder])

  const setLink = useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes('link').href as string | undefined
    const url = window.prompt('URL', previousUrl ?? '')

    if (url === null) {
      return
    }

    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }

    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
  }, [editor])

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!editor || !event.target.files?.length) return

    const file = event.target.files[0]
    if (!file) return
    
    const formData = new FormData()
    formData.append('file', file)

    setIsUploading(true) // Start loading state

    try {
      const response = await fetch('/api/post/upload/image', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json() as { success: boolean; message?: string; imageUrl?: string }
      console.log(data)
      if (!response.ok || !data.success) {
        throw new Error(data.message ?? 'Image upload failed')
      }

      // Use the URL from the server response
      const imageUrl = data.imageUrl
      if (imageUrl) {
        editor.chain().focus().setImage({ src: imageUrl }).run()
      }

    } catch (error) {
      console.error(error)
      // Optionally show an error message to the user
      alert('Error uploading image. Please try again.')
    } finally {
      setIsUploading(false) // End loading state
      // Reset file input value to allow uploading the same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }
  
  const addYoutubeVideo = () => {
    if (!editor) return;
    const url = prompt('Enter YouTube URL')

    if (url) {
      editor.commands.setYoutubeVideo({
        src: url,
        width: 640,
        height: 480,
      })
    }
  }


  if (!editor) {
    return null
  }

  return (
    <div className="rounded-md">
      {/* Toolbar */}
      <div className="toolbar flex flex-wrap items-center gap-1 border-b p-2">
        {/* Basic Formatting */}
        <Toggle
          size="sm"
          pressed={editor.isActive('bold')}
          onPressedChange={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="h-4 w-4" />
        </Toggle>
        <Toggle
          size="sm"
          pressed={editor.isActive('italic')}
          onPressedChange={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="h-4 w-4" />
        </Toggle>
        <Toggle
          size="sm"
          pressed={editor.isActive('strike')}
          onPressedChange={() => editor.chain().focus().toggleStrike().run()}
        >
          <Strikethrough className="h-4 w-4" />
        </Toggle>
        <Toggle
          size="sm"
          pressed={editor.isActive('underline')}
          onPressedChange={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon className="h-4 w-4" />
        </Toggle>

        <Separator orientation="vertical" className="h-8 bg-gray-300 dark:bg-gray-600" />

        {/* Headings */}
        <Toggle
          size="sm"
          pressed={editor.isActive('heading', { level: 1 })}
          onPressedChange={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
        >
          <Heading1 className="h-4 w-4" />
        </Toggle>
        <Toggle
          size="sm"
          pressed={editor.isActive('heading', { level: 2 })}
          onPressedChange={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          <Heading2 className="h-4 w-4" />
        </Toggle>
        <Toggle
          size="sm"
          pressed={editor.isActive('heading', { level: 3 })}
          onPressedChange={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
        >
          <Heading3 className="h-4 w-4" />
        </Toggle>

        <Separator orientation="vertical" className="h-8 bg-gray-300 dark:bg-gray-600" />
        
        {/* Media and Links */}
        <Button
          variant="ghost"
          size="icon"
          onClick={setLink}
          data-active={editor.isActive('link')}
        >
          <LinkIcon className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading} // Disable button during upload
        >
          {isUploading ? (
            <Loader2 className="h-4 w-4 animate-spin" /> // Show spinner
          ) : (
            <ImageIcon className="h-4 w-4" /> // Show image icon
          )}
        </Button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />
        
        <Button
          variant="ghost"
          size="icon"
          onClick={addYoutubeVideo}
        >
          <YoutubeIcon  width='30' height='30' />
        </Button>


        <Separator orientation="vertical" className="h-8 bg-gray-300 dark:bg-gray-600" />

        {/* Lists */}
        <Toggle
          size="sm"
          pressed={editor.isActive('bulletList')}
          onPressedChange={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="h-4 w-4" />
        </Toggle>
        <Toggle
          size="sm"
          pressed={editor.isActive('orderedList')}
          onPressedChange={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="h-4 w-4" />
        </Toggle>

        {/* List Actions */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => editor.chain().focus().splitListItem('listItem').run()}
          disabled={!editor.can().splitListItem('listItem')}
        >
          <Split className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => editor.chain().focus().sinkListItem('listItem').run()}
          disabled={!editor.can().sinkListItem('listItem')}
        >
          <Indent className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => editor.chain().focus().liftListItem('listItem').run()}
          disabled={!editor.can().liftListItem('listItem')}
        >
          <Outdent className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
        >
          <Undo className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
        >
          <Redo className="h-4 w-4" />
        </Button>
      </div>

      {/* Editor Content */}
      <EditorContent editor={editor} className="outline-none border-none" />
    </div>
  )
}