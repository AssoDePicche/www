import { JSXElementConstructor, ReactElement } from 'react';

import type Post from '@lib/post';

import Header from './Header';

export default function PostComponent({ content, post }: { content: ReactElement<unknown, string | JSXElementConstructor<any>>, post: Post }) {
    return (
        <div>
        <Header background={post.background} lastModifiedDate={post.lastModifiedDate} title={post.title} />
        <article>{content}</article>
        </div>
    );
}
