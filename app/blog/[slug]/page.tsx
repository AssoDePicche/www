import path from 'path';

import { fetchPost, fetchPosts, POSTS_DIR } from '@lib/blog';

import { fetchMd } from '@lib/mdx';

import type Post from '@lib/post';

import PostContent from '@components/Blog/Post';

export async function generateStaticParams() {
  const posts: Post[] = fetchPosts();

  return posts.map((post: Post) => ({ slug: post.path }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const filename: string = slug + '.mdx';

  const post: Post = fetchPost(filename);

  const filePath: string = path.join(POSTS_DIR, filename);
  
  const { content } = await fetchMd(filePath);

  return <PostContent content={content} post={post} />
}
