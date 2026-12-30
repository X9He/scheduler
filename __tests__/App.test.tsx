import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../App';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

test('opens the day schedule with the existing events', async () => {
  await render(<App />);
  expect(screen.getByText('12 AM')).toBeOnTheScreen();
  expect(screen.getByText('event one, david toman')).toBeOnTheScreen();
});

test('keeps the draft through repeat and alert selection and adds it to the day', async () => {
  await render(<App />);
  await fireEvent.press(screen.getByText('Add'));
  await fireEvent.changeText(screen.getByPlaceholderText(' Title'), 'Planning');
  await fireEvent.press(screen.getByText('Repeat'));
  await fireEvent.press(screen.getByText('Every Week'));
  await fireEvent.press(screen.getByText('Alert'));
  await fireEvent.press(screen.getByText('30 minutes before'));
  expect(screen.getByText(/Every Week/)).toBeOnTheScreen();
  expect(screen.getByText(/30 minutes before/)).toBeOnTheScreen();
  await fireEvent.press(screen.getByText('Add'));
  expect(screen.getByText('Planning')).toBeOnTheScreen();
});

test('clears the search field', async () => {
  await render(<App />);
  await fireEvent.press(screen.getByText('Search'));
  await fireEvent.changeText(
    screen.getByPlaceholderText('Type Here...'),
    'Planning',
  );
  await fireEvent.press(screen.getByLabelText('Clear search'));
  expect(screen.getByPlaceholderText('Type Here...')).toHaveDisplayValue('');
});
