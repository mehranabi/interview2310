import React, { useEffect, useState } from 'react'

export function Counter({ step = 1 }: { step?: number }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setCount(count + step), 1000)
    return () => clearInterval(id)
  }, [])
  return <div>{count}</div>
}
