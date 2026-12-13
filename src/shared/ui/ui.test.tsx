import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AvatarType } from '../../modules/pool/domain/AvatarType';
import { CommonText } from '../constants/CommonText';
import { Avatar } from './Avatar';
import { Logo } from './Logo';
import { Tooltip } from './Tooltip';

it('reveals a tooltip on tap', async () => {
  render(<Tooltip text="popcorn" />);
  await userEvent.click(screen.getByRole('button', { name: CommonText.hint }));
  expect(screen.getByRole('tooltip')).toHaveTextContent('popcorn');
});

it('only loads photos stored inside the app', () => {
  const { container, rerender } = render(
    <Avatar name="Ana" color="red" type={AvatarType.Photo} value="https://example.com/a.png" />,
  );
  expect(container.querySelector('img')).toBeNull();
  rerender(<Avatar name="Ana" color="red" type={AvatarType.Photo} value="data:image/jpeg;base64,AA" />);
  expect(container.querySelector('img')).not.toBeNull();
});

it('shows the brand logo with an accessible name', () => {
  render(<Logo />);
  expect(screen.getByRole('img', { name: CommonText.appName })).toBeInTheDocument();
});
