import fs from 'fs';

import matter from 'gray-matter';

import path from 'path';

import type Post from './post';

export const POSTS_DIR: string = path.join(process.cwd(), 'blog');

export const fetchPost = (slug: string): Post => {
    const filepath: string = path.join(POSTS_DIR, slug);

    const fileContents: string = fs.readFileSync(filepath, 'utf-8');

    const metadata: fs.Stats = fs.statSync(filepath);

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

    const filterByExtension = (filename: string) => filename.endsWith('.mdx');

    return fs.readdirSync(POSTS_DIR).filter(filterByExtension);
}

export const fetchPosts = (): Post[] => {
    const slugs: string[] = fetchPostsSlugs();

    const mapSlugsIntoPosts = (slug: string): Post => fetchPost(slug);

    const sortPostsByLastModifiedDate = (aPost: Post, anotherPost: Post): number => anotherPost.lastModifiedDate.getTime() - aPost.lastModifiedDate.getTime();

    const filterByPublishStatus = (post: Post) => post.isPublished;

    return slugs.map(mapSlugsIntoPosts).filter(filterByPublishStatus).sort(sortPostsByLastModifiedDate);
};

export const fetchFeaturedPost = (): Post | null => {
    if (!fs.existsSync(POSTS_DIR)) {
        return null;
    }

    const filterByExtension = (filename: string) => filename.endsWith('.mdx');

    const slug: string = fs.readdirSync(POSTS_DIR).filter(filterByExtension)[0];

    if (!slug) {
        return null;
    }

    return fetchPost(slug);
};
