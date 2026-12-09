import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from './label';

const meta = {
  component: Label,
  tags: ['ai-generated', 'autodocs'],
  args: { children: 'Email' },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
