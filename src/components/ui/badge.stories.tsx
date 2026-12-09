import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Badge } from './badge';

const meta = {
  component: Badge,
  tags: ['ai-generated', 'autodocs'],
  args: { children: 'Badge' },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: 'Default' } };
export const Secondary: Story = { args: { variant: 'secondary', children: 'Secondary' } };
export const Outline: Story = { args: { variant: 'outline', children: 'Outline' } };
export const Destructive: Story = { args: { variant: 'destructive', children: 'Destructive' } };

export const AsLink: Story = {
  args: { render: <a href="#releases" />, children: 'v1.0' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'v1.0' })).toHaveAttribute('href', '#releases');
  },
};
