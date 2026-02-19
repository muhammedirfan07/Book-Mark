# Supabase RLS (Row Level Security) Setup Instructions

## Problem
You're getting a `42501` error: "new row violates row-level security policy for table 'bookmarks'"

This means Row Level Security is enabled on your `bookmarks` table, but the policies aren't configured correctly.

## Solution: Set up RLS Policies

### Step 1: Open Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor** (in the left sidebar)

### Step 2: Run the SQL Script
1. Copy the contents of `supabase-rls-policies.sql`
2. Paste it into the SQL Editor
3. Click **Run** (or press Ctrl+Enter)

### Step 3: Verify Policies
1. Go to **Authentication** → **Policies** (or **Table Editor** → `bookmarks` → **Policies**)
2. You should see 4 policies:
   - Users can insert their own bookmarks
   - Users can view their own bookmarks
   - Users can update their own bookmarks
   - Users can delete their own bookmarks

## What These Policies Do

- **INSERT Policy**: Allows authenticated users to create bookmarks, but only if `user_id` matches their authenticated user ID (`auth.uid()`)
- **SELECT Policy**: Users can only query/view bookmarks where `user_id` matches their authenticated user ID
- **UPDATE Policy**: Users can only update their own bookmarks
- **DELETE Policy**: Users can only delete their own bookmarks

## Important Notes

- `auth.uid()` is a Supabase function that returns the authenticated user's ID
- The `TO authenticated` clause ensures only logged-in users can perform these operations
- The `WITH CHECK` clause validates data on INSERT/UPDATE
- The `USING` clause filters rows on SELECT/UPDATE/DELETE

## Testing

After running the SQL:
1. Log in as User 1
2. Try adding a bookmark - it should work now!
3. Log in as User 2
4. Verify User 2 can only see their own bookmarks
5. Verify User 2 cannot delete User 1's bookmarks

## Troubleshooting

If you still get errors:
1. Check that RLS is enabled: `SELECT tablename, rowsecurity FROM pg_tables WHERE tablename = 'bookmarks';`
2. Verify your `bookmarks` table has a `user_id` column of type `uuid`
3. Make sure the `user_id` column references `auth.users(id)` if you have foreign key constraints
4. Check the browser console for detailed error messages
