// import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import { composeStories } from '@storybook/react';
import '@testing-library/jest-dom';

import * as DemoStories from './demo.stories';



const { BaseNtCustomDxServiceWidget } = composeStories(DemoStories);

test('renders NtCustomDxServiceWidget', async () => {
  render(<BaseNtCustomDxServiceWidget />);
  expect(await screen.findByText('GET STARTED')).toBeVisible();
  expect(await screen.findByText('REQUEST CALLBACK')).toBeVisible();
  expect(await screen.findByText('Choose your JURISDICTION')).toBeVisible();
  expect(await screen.findByText('Major Countries')).toBeVisible();
  expect((await screen.findAllByText('Australia')).length).toBeGreaterThan(0);
  expect((await screen.findAllByText('United Kingdom')).length).toBeGreaterThan(0);
});
