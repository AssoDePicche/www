import NextLink from 'next/link';

import styled from 'styled-components';

import { formatLocalDate } from '@lib/formatters';

import type Post from '@lib/post';

import { Theme } from '@components/Layout/Theme';

import Image from '../Image';

export default function Post({ post }: { post: Post }) {
    const {
        abstract,
        background,
        lastModifiedDate,
        path,
        tags,
        title,
    } = post;

    const URL: string = '/blog/' + path;

    return (
        <CardContainer>
            <NextLink href={URL}>
                <Image alt={title} src={background} />
            </NextLink>
            <Container>
                <NextLink href={URL}>
                    <PostTitle>{title}</PostTitle>
                    <PostDate>{formatLocalDate(lastModifiedDate)}</PostDate>
                </NextLink>
                <PostAbstract>{abstract}</PostAbstract>
                <TagsContainer>
                    { tags.map((tag: string, index: number) => ( <Tag key={index}>#{tag}</Tag> ))}
                </TagsContainer>
            </Container>
        </CardContainer>
    );
}

const PostTitle = styled.h3`
    align-items: center;
    color: ${Theme.colors.font};
    display: flex;
    font-size: 1.8rem;
    gap: 1rem;
`;

const PostAbstract = styled.p`
    color: ${Theme.colors.font};
    font-size: 1.6rem;
    line-height: 1.5;
    text-align: left;
`;
const PostDate = styled.span`
    color: ${Theme.colors.accent};
    font-size: 1.4rem;
`;

const Container = styled.article`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const TagsContainer = styled.div`
    display: flex;
    gap: 1rem;
`;

const Tag = styled.span`
    color: ${Theme.colors.accent};
    font-size: 1.2rem;
    font-style: italic;
`;

const CardContainer = styled.div`
    display: flex;
    gap: 2rem;

    @media(max-width: ${Theme.breakpoints.sm}) {
        flex-direction: column;
    }
`;
