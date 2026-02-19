'use client'

import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from '@/utils/supabase/client'
import BookmarkForm from '../components/AddBookmark'
import BookmarkList from '../components/BookmarkList'
import Header from '../components/Header'

type Bookmark = {
  id: string
  title: string
  url: string
  user_id: string
}

export default function Dashboard() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [user, setUser] = useState<User | null>(null)

  //  Fetch logged-in user
  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await supabase.auth.getUser()

      if (error) {
        console.error('Error getting user:', error)
        return
      }

      setUser(data.user)
    }

    fetchUser()
  }, [])

  // Fetch bookmarks
  const fetchBookmarks = async () => {
    if (!user) return

    const { data, error } = await supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching bookmarks:', error)
      return
    }

    setBookmarks(data || [])
  }

  // Fetch immediately when user loads
  useEffect(() => {
    if (!user) return

    fetchBookmarks()

    //  Realtime subscription
    const channel = supabase
      .channel(`user-${user.id}-bookmarks`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchBookmarks()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user])

  return (
    <>
      <Header user={user} />

      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">My Bookmarks</h1>

        <BookmarkForm refresh={fetchBookmarks} />

        <BookmarkList
          bookmarks={bookmarks}
          refresh={fetchBookmarks}
          user={user}
        />
      </div>
    </>
  )
}
