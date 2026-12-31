'use client';

import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { styled } from 'styled-components';

import Button from '@components/common/Button';
import { Theme } from '@components/Layout/Theme';
import { createToast } from '@components/Toast';
import { useToast } from '@components/Toast/Context';

import { type Either } from './Mailing/Either';
import { sendEmail } from './Mailing';

const fieldStyles = `
  background-color: transparent;
  border: 0.2rem solid ${Theme.colors.accent};
  border-radius: 0.8rem;
  color: ${Theme.colors.font};
  font-family: ${Theme.typography.family.primary};
  font-size: 1.6rem;
  padding: 1rem;
  transition: border-color 150ms ease;

  &:focus-visible {
    border-color: ${Theme.colors.font};
    outline: none;
  }
`;

const Input = styled.input`
  ${fieldStyles}
  height: 4.8rem;
  width: 32rem;

  @media (max-width: ${Theme.breakpoints.sm}) {
    height: 5.6rem;
    width: 100%;
  }
`;

const Select = styled.select`
  ${fieldStyles}
  height: 4.8rem;
  width: 32rem;

  option {
    background-color: ${Theme.colors.background};
    color: ${Theme.colors.font};
  }

  @media (max-width: ${Theme.breakpoints.sm}) {
    height: 5.6rem;
    width: 100%;
  }
`;

const Textarea = styled.textarea`
  ${fieldStyles}
  height: 10.9rem;
  min-width: 32rem;
  width: 100%;

  @media (max-width: ${Theme.breakpoints.sm}) {
    width: 100%;
  }
`;

const Container = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;

  @media (max-width: ${Theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

interface ContactRequest {
  body: string;
  from: string;
  subject: string;
}

export const Form = () => {
  const [isPending, setIsPending] = useState<boolean>(false);

  const { reset, register, handleSubmit } = useForm<ContactRequest>({
    defaultValues: { body: '', from: '', subject: '' },
  });

  const { addToast } = useToast();

  const onSubmit = useCallback(
    async (data: ContactRequest) => {
      setIsPending(true);

      const either: Either<string, string> = await sendEmail(data.body, data.from, data.subject);

      if (either.isLeft()) {
        addToast(createToast('Não foi possível enviar o e-mail', 'error'));
      } else {
        addToast(createToast('E-mail enviado', 'info'));
        reset();
      }

      setIsPending(false);
    },
    [addToast, reset]
  );

  const subjects: string[] = ['Pesquisa', 'Outros Assuntos'];

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Container>
        <InputContainer>
          <Input
            aria-label="E-mail"
            disabled={isPending}
            placeholder="E-mail"
            type="email"
            {...register('from', { required: true })}
          />

          <Select
            aria-label="Assunto"
            disabled={isPending}
            {...register('subject', { required: true })}
          >
            <option value="" disabled>
              Escolha um assunto
            </option>
            {subjects.map((subject: string, index: number) => (
              <option key={index} value={subject}>
                {subject}
              </option>
            ))}
          </Select>
        </InputContainer>

        <Textarea
          aria-label="Mensagem"
          disabled={isPending}
          placeholder="Mensagem"
          {...register('body', { required: true })}
        />
      </Container>

      <Button disabled={isPending} type="submit">
        {isPending ? 'Enviando...' : 'Enviar'}
      </Button>
    </form>
  );
};

