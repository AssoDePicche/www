import Link from 'next/link';

import { differenceInYears } from 'date-fns';

import styled from 'styled-components';

import CV from '@components/Home/CV';

import { Theme } from '@components/Layout/Theme';

import { Paragraph } from '@components/common/Typography';

const Container = styled.section`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  padding: 1.6rem 0;

  @media (min-width: ${Theme.breakpoints.sm}) {
    align-items: flex-start;
    flex-direction: row;
    gap: 3.2rem;
  }
`;

const Avatar = styled.img`
  aspect-ratio: 1;
  border: 1px solid ${Theme.colors.outline};
  border-radius: 1.2rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  flex-shrink: 0;
  object-fit: cover;
  width: 16rem;

  @media (min-width: ${Theme.breakpoints.sm}) {
    width: 19.2rem;
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  text-align: center;

  @media (min-width: ${Theme.breakpoints.sm}) {
    text-align: left;
  }
`;

const Name = styled.h1`
  color: ${Theme.colors.font};
  font-size: 3.2rem;
  font-weight: 700;
  line-height: 1.15;
`;

const Headline = styled.p`
  color: ${Theme.colors.accent};
  font-size: 1.6rem;
  font-weight: 600;
`;

const Actions = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  justify-content: center;
  margin-top: 0.8rem;

  @media (min-width: ${Theme.breakpoints.sm}) {
    justify-content: flex-start;
  }
`;

const SecondaryLink = styled(Link)`
  align-items: center;
  border: 0.175rem solid ${Theme.colors.outline};
  border-radius: 0.8rem;
  color: ${Theme.colors.font};
  display: inline-flex;
  font-size: 1.5rem;
  font-weight: 500;
  padding: 0.9rem 1.6rem;
  text-decoration: none;
  transition: border-color 150ms ease, color 150ms ease;

  &:hover {
    border-color: ${Theme.colors.accent};
    color: ${Theme.colors.accent};
    text-decoration: none;
  }

  &:focus-visible {
    outline: 2px solid ${Theme.colors.font};
    outline-offset: 2px;
  }
`;

export const Profile = () => {
  const years = differenceInYears(new Date(), new Date(2004, 6, 27));

  return (
    <Container>
      <Avatar alt="Samuel do Prado Rodrigues" src="https://avatars.githubusercontent.com/u/86676526?v=4" />

      <Content>
        <div>
          <Name>Samuel, {years}</Name>
          <Headline>P&D @ Nanocomm S.A</Headline>
        </div>

        <Paragraph>
          Atuo como membro do Laboratório de Computação Aplicada (LABCOM3) do
          Instituto Federal de Educação, Ciência e Tecnologia de São Paulo
          (campus Guarulhos), onde me concentro no estudo de aplicações de
          modelos de inteligência artificial e teoria dos jogos para otimização
          de algoritmos RMCSA em redes ópticas elásticas.
        </Paragraph>

        <Actions>
          <CV />
          <SecondaryLink href="/blog">Ver Blog</SecondaryLink>
        </Actions>
      </Content>
    </Container>
  );
};
