import fs from 'fs';

import matter from 'gray-matter';

import path from 'path';

import { type Post } from '../types/post';

export { type Post };

export const POSTS_DIR = path.join(process.cwd(), 'blog');

export const fetchPost = (slug: string): Post => {
    const filepath = path.join(POSTS_DIR, slug);

    const fileContents = fs.readFileSync(filepath, 'utf-8');

    const metadata = fs.statSync(filepath);

    const { data, content } = matter(fileContents);

    return {
        ...data,
        content,
        lastModifiedDate: new Date(metadata.mtime),
        path: slug.replace(/\.mdx$/, ''),
    } as Post;
};

export const fetchPostsSlugs = (): string[] => {
    if (!fs.existsSync(POSTS_DIR)) {
        return [];
    }

    return fs.readdirSync(POSTS_DIR).filter((file: string) => file.endsWith('.mdx'));
}

export const fetchPosts = () => {
    const slugs: string[] = fetchPostsSlugs();

    const mapSlugsIntoPosts = (slug: string): Post => fetchPost(slug);

    const sortPostsByLastModifiedDate = (aPost: Post, anotherPost: Post): number => anotherPost.lastModifiedDate.getTime() - aPost.lastModifiedDate.getTime();

    return slugs.map(mapSlugsIntoPosts).sort(sortPostsByLastModifiedDate);
};
