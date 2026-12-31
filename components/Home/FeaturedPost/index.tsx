import Link from 'next/link';
import styled from 'styled-components';

import { Theme } from '@components/Layout/Theme';
import { formatLocalDate } from '@lib/formatters';

export interface FeaturedPostProps {
  abstract: string;
  background?: string;
  lastModifiedDate: Date | string;
  slug: string;
  tags?: string[];
  title: string;
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-top: 2.4rem;
`;

const SectionLabel = styled.span`
  color: ${Theme.colors.accent};
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const CardLink = styled(Link)<{ $background: string }>`
  background-image: linear-gradient(
      to right,
      rgba(23, 23, 23, 0.94) 0%,
      rgba(23, 23, 23, 0.82) 60%,
      rgba(23, 23, 23, 0.65) 100%
    ),
    url(${(props) => props.$background});
  background-position: center;
  background-size: cover;
  border: .2rem solid ${Theme.colors.outline};
  border-radius: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding: 2rem 2.4rem;
  text-decoration: none;
  transition: border-color 180ms ease, transform 180ms ease;

  &:hover {
    border-color: ${Theme.colors.accent};
    text-decoration: none;
  }

  &:focus-visible {
    outline: 2px solid ${Theme.colors.font};
    outline-offset: 2px;
  }
`;

const Meta = styled.div`
  align-items: center;
  color: ${Theme.colors.accent};
  display: flex;
  flex-wrap: wrap;
  font-size: 1.3rem;
  gap: 0.8rem;
`;

const Tag = styled.span`
  border: 1px solid ${Theme.colors.outline};
  border-radius: 0.4rem;
  color: ${Theme.colors.font};
  font-size: 1.1rem;
  padding: 0.2rem 0.6rem;
`;

const Title = styled.h2`
  color: ${Theme.colors.font};
  font-size: 2.2rem;
  font-weight: 700;
  line-height: 1.25;
`;

const Abstract = styled.p`
  color: ${Theme.colors.font};
  font-size: 1.5rem;
  line-height: 1.5;
  max-width: 65ch;
  opacity: 0.88;
`;

const ReadMore = styled.span`
  align-items: center;
  color: ${Theme.colors.accent};
  display: inline-flex;
  font-size: 1.4rem;
  font-weight: 600;
  gap: 0.4rem;
  margin-top: 0.4rem;
`;

export const FeaturedPost = ({
  abstract,
  background,
  lastModifiedDate,
  slug,
  tags = [],
  title,
}: FeaturedPostProps) => {
  const prefix = process.env.NODE_ENV?.toLowerCase() === 'production' ? '/www' : '';
  const bgUrl = background
    ? background.startsWith(prefix)
      ? background
      : `${prefix}${background}`
    : '';

  return (
    <Section aria-label="Último post">
      <SectionLabel>Última publicação</SectionLabel>

      <CardLink href={`/blog/${slug}`} $background={bgUrl}>
        <Meta>
          <time dateTime={new Date(lastModifiedDate).toISOString()}>
            {formatLocalDate(new Date(lastModifiedDate))}
          </time>
          {tags.map((tag) => (
            <Tag key={tag}>#{tag}</Tag>
          ))}
        </Meta>

        <Title>{title}</Title>
        <Abstract>{abstract}</Abstract>
      </CardLink>
    </Section>
  );
};

