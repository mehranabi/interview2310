import React from 'react'

// app/blog/[slug]/page.tsx
export default async function BlogPost({ params }) {
  const post = await fetch(`https://cms.example.com/posts/${params.slug}`, {
    cache: 'force-cache',
  }).then((res) => res.json())

  return <article>{post.body}</article>
}

// An app route expects loading.tsx to cover a slow fetch, but the screen stays blank until data arrives.
