'use client'

import { useState } from 'react'
import { supabase } from '@/utils/supabase/client' 


type BookmarkFormProps = {
  refresh: () => void
}

export default function BookmarkForm({ refresh }: BookmarkFormProps) {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)

  const addBookmark = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !url) return alert('Please provide both title and URL')

    setLoading(true)

    try {
      const { data, error } = await supabase
        .from('bookmarks')
        .insert([
          {
            title,
            url,
          },
        ])

      if (error) {
        console.error('Error adding bookmark:', error)
        alert(`Failed to add bookmark: ${error.message}`)
        return
      }

      console.log('Bookmark added:', data)
      setTitle('')
      setUrl('')
      refresh()
    } catch (err: any) {
      console.error('Unexpected error:', err)
      alert('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
  onSubmit={addBookmark}
  className="
    flex md:flex-row flex-col gap-3
    bg-white
    p-4
  "
>

  <input
    type="text"
    required
    placeholder="Bookmark title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    className="
      rounded-lg
      border border-gray-300
      bg-gray-50
      px-3 py-2
      text-sm text-gray-800
      outline-none
      transition
      focus:border-blue-500
      focus:ring-3 focus:ring-blue-500/20
    "
  />
  <input
    type="url"
    required
    placeholder="https://example.com"
    value={url}
    onChange={(e) => setUrl(e.target.value)}
    className="
      rounded-lg
      border border-gray-300
      bg-gray-50
      px-3 py-2
      text-sm text-gray-800
      outline-none
      transition
      focus:border-blue-500
      focus:ring-3 focus:ring-blue-500/20
    "
  />

  <button
    type="submit"
    disabled={loading}
    className="
      flex items-center justify-center gap-2
      rounded-lg
      bg-blue-600
      px-4 py-2
      text-sm font-medium text-white
      transition
      hover:bg-blue-700
      cursor-pointer
      disabled:opacity-50 disabled:cursor-not-allowed
    "
  >
    
    {loading ? "Adding…" : "Add Bookmark"}
  </button>
</form>

  )
}
