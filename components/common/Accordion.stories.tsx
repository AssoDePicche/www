import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import Accordion from './Accordion';

const meta = {
    component: Accordion,
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        title: 'Mock Title'
    },
};
