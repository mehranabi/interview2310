import React from 'react'

export const dynamic = 'force-static'

export default async function Page() {
  const res = await fetch('https://api.example.com/user', { cache: 'no-store' })
  const user = await res.json()
  return <pre>{JSON.stringify(user)}</pre>
}
