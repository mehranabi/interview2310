// @ts-nocheck

// app/dashboard/page.tsx
import { Suspense } from 'react'
import UserProfile from '../components/UserProfile'

export default function Dashboard() {
  return (
    <div>
      <Suspense fallback={<p>Loading...</p>}>
        <UserProfile />
      </Suspense>
      <Suspense fallback={<p>Loading...</p>}>
        <UserWallet />
      </Suspense>
    </div>
  )
}

// export default function Dashboard() {
//   const wallet = await fetch('/wallet')
//   const profile = await fetch('/profile')
//   return (
//     <div>
//       <UserProfile profile={profile} />
//       <UserWallet wallet={wallet} />
//     </div>
//   )
// }

// app/components/UserProfile.tsx
;('use client')

import { useUserProfile } from '../lib/use-user-profile'

export default function UserProfile() {
  const profile = useUserProfile()
  return <div>{profile.name}</div>
}

// app/components/User/Wallet.tsx
;('use client')

import { useUserWallet } from '../lib/use-user-wallet'

export default function UserWallet() {
  const profile = useUserWallet()
  return <div>{profile.name}</div>
}
