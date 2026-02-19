'use client'

import { supabase } from '@/utils/supabase/client'
import type { User } from '@supabase/supabase-js'
import { Trash2, ExternalLink } from 'lucide-react'

type Bookmark = {
  id: string
  title: string
  url: string
  user_id: string
}

type BookmarkListProps = {
  bookmarks: Bookmark[]
  refresh: () => void
  user: User | null
}

export default function BookmarkList({ bookmarks, refresh, user }: BookmarkListProps) {

  const removeBookmark = async (bookmark: Bookmark) => {
    if (!user) return

    const { error } = await supabase
      .from('bookmarks')
      .delete()
      .eq('id', bookmark.id)
      .eq('user_id', user.id)

    if (!error) refresh()
  }

  // Extract favicon automatically
  const getFavicon = (url: string) => {
    try {
      const domain = new URL(url).hostname
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
    } catch {
      return ''
    }
  }

  return (
    <div className="space-y-4">
  
   
      {bookmarks.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
          <p className="text-gray-500 text-sm">
            No bookmarks yet. Start adding your favorite links 
          </p>
        </div>
      )}
  
      {bookmarks.map((b) => (
        <div
          key={b.id}
          className="
            group flex items-center gap-4
            rounded-xl border border-gray-200
            bg-white p-4
            transition-all duration-200
            hover:shadow-lg hover:-translate-y-0.5
          "
        >
  
          <img
            src={getFavicon(b.url)}
            alt=""
            className="h-8 w-8 rounded-md border border-gray-200 object-cover"
          />
  
          <div className="min-w-0 flex-1">
            <a
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2
                font-medium text-gray-800
                transition-colors
                hover:text-blue-600
              "
            >
              <span className="truncate">{b.title}</span>
              <ExternalLink className="h-4 w-4 shrink-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
            </a>
  
            <p className="mt-1 truncate text-xs text-gray-500">
              {b.url}
            </p>
          </div>
  
         
          <button
  onClick={() => removeBookmark(b)}
  disabled={!user || b.user_id !== user.id}
  title="Delete bookmark"
  className="
    rounded-lg p-2
    text-gray-400
    transition-all duration-200
    hover:bg-red-500/10 hover:text-red-600

    opacity-100 md:opacity-0
    md:group-hover:opacity-100

    disabled:opacity-30 disabled:pointer-events-none
  "
>
  <Trash2 className="h-4 w-4" />
</button>

  
        </div>
      ))}
  
    </div>
  )
  
}
