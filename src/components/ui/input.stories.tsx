import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Input } from './input';
import { Label } from './label';

const meta = {
  component: Input,
  tags: ['ai-generated', 'autodocs'],
  args: { type: 'email', placeholder: 'name@example.com' },
  render: (args) => (
    <div className="grid max-w-sm gap-3">
      <Label htmlFor="email">Email</Label>
      <Input id="email" {...args} />
    </div>
  ),
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Email');
    await userEvent.type(input, 'ada@example.com');
    await expect(input).toHaveValue('ada@example.com');
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const Invalid: Story = {
  args: { 'aria-invalid': true, defaultValue: 'not-an-email' },
};
