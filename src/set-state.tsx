import React, { useState } from 'react'

function firstAnimation(): boolean {
  // run animation
  return true
}

function secondAnimation(): boolean {
  // run animation
  return true
}

export function MyComponent() {
  const [animate, setAnimate] = useState<() => void>()

  // crash here!
  const onStartPress = () => animate?.()

  const onFirstAnimationSelect = () => setAnimate(firstAnimation)
  const onSecondAnimationSelect = () => setAnimate(secondAnimation)

  return (
    <div>
      <button onClick={onFirstAnimationSelect}>First Animation</button>
      <button onClick={onSecondAnimationSelect}>Second Animation</button>
      <button onClick={onStartPress}>Start</button>
    </div>
  )
}
