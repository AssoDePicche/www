import styled from 'styled-components';

import Card from '@components/Blog/Post/Card';

import { Paragraph, Title } from '@components/common/Typography';

import { fetchPosts } from '@lib/blog';

import type Post from '@lib/post';

export default function Page() {
  const posts: Post[] = fetchPosts();

  return (
    <div>
      <Title>Blog.</Title>

      <Paragraph>Às vezes escrevo, outras vezes publico.</Paragraph>

      <Container>
        <Posts posts={posts} />
      </Container>
    </div>
  );
}

function Posts({ posts }: { posts: Post[] }) {
    if (posts.length === 0) {
        return <EmptyState />;
    }

    return posts.map((post: Post, index: number) => <Card key={index} post={post} /> );
}

const EmptyState = () => <Paragraph>Ops! Ainda não escrevi nada :P</Paragraph>;

const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;
`;
