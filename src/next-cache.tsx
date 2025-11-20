import React from 'react'

async function fetchUser(): Promise<{ balance: number }> {
  const res = await fetch('https://api.example.com/user', {
    cache: 'force-cache',
  })
  const user = (await res.json()) as { balance: number }
  return user
}

export const dynamic = 'force-static'

export default async function Page() {
  const { balance } = await fetchUser()
  return <pre>User Balance: {balance}</pre>
}
