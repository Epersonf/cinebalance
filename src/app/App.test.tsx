import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FixedPicker } from '../test/FixedPicker';
import { App } from './App';
import { AppServices } from './AppServices';
import { CommonText } from '../shared/constants/CommonText';
import { ErrorText } from '../shared/constants/ErrorText';
import { DrawText } from '../modules/draw/DrawText';
import { HelpText } from '../modules/help/HelpText';
import { HistoryText } from '../modules/history/HistoryText';
import { DomainErrorCode } from '../modules/pool/domain/DomainErrorCode';
import { HomeText } from '../modules/pools/HomeText';
import { UrnText } from '../modules/urn/UrnText';
import { WizardText } from '../modules/wizard/WizardText';

const open = () => {
  const user = userEvent.setup();
  render(<App services={AppServices.create(localStorage, new FixedPicker(0), 0)} />);
  const click = (name: string) => user.click(screen.getByRole('button', { name }));
  return { user, click };
};

const createCouple = async ({ user, click }: ReturnType<typeof open>) => {
  await click(HomeText.create);
  await user.type(screen.getByLabelText(WizardText.poolName), 'Sofá');
  await click(WizardText.next);
  await user.type(screen.getByLabelText(WizardText.memberName(1)), 'Ana');
  await user.type(screen.getByLabelText(WizardText.memberName(2)), 'Bruno');
  await click(WizardText.next);
  await user.click(screen.getByRole('radio', { name: '1' }));
  await click(WizardText.finish);
};

it('runs a whole session: create, fill, confer, draw and remember', async () => {
  const app = open();
  await createCouple(app);
  const inputs = screen.getAllByLabelText(UrnText.movie);
  await app.user.type(inputs[0]!, 'Alien{Enter}');
  expect(screen.getByRole('button', { name: UrnText.confer })).toBeDisabled();
  await app.user.type(screen.getByLabelText(UrnText.movie), 'Heat{Enter}');
  await app.click(UrnText.confer);
  expect(screen.getByRole('button', { name: DrawText.roll })).toBeDisabled();
  await app.user.click(screen.getByLabelText(DrawText.confirm));
  await app.click(DrawText.roll);
  expect(await screen.findByRole('heading', { name: 'Alien' })).toBeInTheDocument();
  await app.click(DrawText.done);
  await app.click(UrnText.history);
  expect(within(screen.getByRole('list')).getByText('Alien')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: HistoryText.title })).toBeInTheDocument();
});

it('shows why the wizard cannot advance', async () => {
  const app = open();
  await app.click(HomeText.create);
  await app.click(WizardText.next);
  expect(screen.getByRole('alert')).toHaveTextContent(ErrorText.byCode[DomainErrorCode.BlankPoolName]);
});

it('keeps pools between visits and deletes only after confirmation', async () => {
  const app = open();
  await createCouple(app);
  await app.click(CommonText.back);
  expect(screen.getByRole('heading', { name: 'Sofá' })).toBeInTheDocument();
  expect(AppServices.create(localStorage).store.pools).toHaveLength(1);
  await app.click(HomeText.remove);
  await app.click(HomeText.confirmRemove);
  expect(screen.getByText(HomeText.empty)).toBeInTheDocument();
});

it('imports a backup and rejects invalid files', async () => {
  const app = open();
  const input = screen.getByLabelText(HomeText.import);
  await app.user.upload(input, new File(['nope'], 'a.json', { type: 'application/json' }));
  expect(await screen.findByText(HomeText.invalidBackup)).toBeInTheDocument();
});

it('explains the rules in a modal with tabs', async () => {
  const app = open();
  await app.click(CommonText.howItWorks);
  await app.user.click(screen.getByRole('tab', { name: HelpText.tabs[1] }));
  expect(screen.getByText(HelpText.session(2))).toBeInTheDocument();
  await app.user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
