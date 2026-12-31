import styled from 'styled-components';

import { Theme } from '@components/Layout/Theme';

const Container = styled.div`
    align-items: center;
    display: inline-flex;
    flex-direction: column;
    width: 280px;
`;

const CoversContainer = styled.a`
    display: block;
    height: 380px;
    width: 280px;
`;

const Cover = styled.img`
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    height: 100%;
    object-fit: cover;
    transition: transform 0.2s ease;
    width: 100%;
`;

const Description = styled.p`
    font-size: ${Theme.typography.size.base};
    text-align: center;
    text-transform: capitalize;
`;

const Title = styled.h3`
    font-size: ${Theme.typography.size.large};
    text-align: center;
    text-transform: capitalize;
`;

interface Properties {
    description: string;
    href?: string;
    cover: string;
    title: string;
}

export default function Card({ description, href, cover, title }: Properties) {
    const prefix: string = process.env.NODE_ENV.toLowerCase() === 'production' ? '/www' : '';

    const proxy: string = prefix + (href ?? '');

    return (
        <Container>
            <CoversContainer href={proxy}>
                <Cover src={prefix + cover} width="280" />
            </CoversContainer>
            <Title>{title}</Title>
            <Description>{description}</Description>
        </Container>
    );
}
