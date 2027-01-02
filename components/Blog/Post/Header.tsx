import styled from 'styled-components';

import { Theme } from '@components/Layout/Theme';

import { formatLocalDate } from '@lib/formatters';

interface Properties {
    background: string;
    lastModifiedDate: Date;
    title: string;
}

export default function Header(properties: Properties) {
    const {
        background,
        lastModifiedDate,
        title,
    } = properties;

    const prefix: string = process.env.NODE_ENV.toLowerCase() === 'production' ? '/www' : '';

    const proxy: string = prefix + (background ?? '');

    return (
        <Container $background={proxy}>
            <div style={{ position: 'absolute' }}>
                <Title>{title}</Title>
                <StyledTime>Última atualização em {formatLocalDate(lastModifiedDate)}</StyledTime>
            </div>
        </Container>
    );
}

interface ContainerProperties {
    $background: string;
}

const Container = styled.header<ContainerProperties>`
    align-items: center;
    display: flex;
    height: 128px;
    overflow: hidden;
    padding: 0 1rem;
    position: relative;
    width: 100%;

    &::before {
        background-image: linear-gradient(
            to right bottom,
            rgba(23, 23, 23, 0.65),
            rgba(23, 23, 23, 0.65)
        ),
        url(${(props) => (props.$background)});
        background-size: cover;
        background-position: center;
        content: '';
        height: 100%;
        left: 0;
        position: absolute;
        top: 0;
        transition: transform 0.6s ease;
        width: 100%;
    }

    &:hover::before {
        transform: scale(1.25);
    }
`;

const Title = styled.h3`
    color: ${Theme.colors.font};
    font-size: 2.4rem;
`;

const StyledTime= styled.time`
    color: ${Theme.colors.font};
    font-size: 1.4rem;
`;
