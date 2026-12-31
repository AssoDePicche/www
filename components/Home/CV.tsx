import { MdOutlineArrowOutward as ArrowIcon } from 'react-icons/md';
import styled from 'styled-components';

import { Theme } from '@components/Layout/Theme';

const CVLink = styled.a`
  align-items: center;
  background-color: transparent;
  border: 0.175rem solid ${Theme.colors.accent};
  border-radius: 0.8rem;
  color: ${Theme.colors.font};
  display: inline-flex;
  font-size: 1.5rem;
  font-weight: 600;
  gap: 0.6rem;
  padding: 0.9rem 1.6rem;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease;

  &:hover {
    background-color: ${Theme.colors.accent};
    color: ${Theme.colors.background};
    text-decoration: none;
  }

  &:focus-visible {
    outline: 2px solid ${Theme.colors.font};
    outline-offset: 2px;
  }
`;

export default function CV() {
  const proxy =
    'https://docs.google.com/document/d/1CV8AYbsNaw6A7vdL_rtnj0StVZLF79TSq40HdsAdxO0/edit?usp=sharing';

  return (
    <CVLink href={proxy} rel="noreferrer" target="_blank">
      <span>Currículo</span>
      <ArrowIcon />
    </CVLink>
  );
}

