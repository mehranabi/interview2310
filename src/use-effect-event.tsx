import React, { useCallback, useEffect, useState } from 'react'

export function MyComponent() {
  const [count, setCount] = useState(0)
  const increment = useCallback(
    () => setCount((prevCount) => prevCount + 1),
    []
  )

  useEffect(() => {
    setInterval(() => {
      console.log('current count', count)
    }, 1000)
  }, [count])

  return (
    <div>
      <button onClick={increment}>Increment</button>
    </div>
  )
}
