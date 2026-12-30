import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { format } from 'date-fns';
import App from '../App';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date(2019, 4, 19, 9, 15));
});

afterEach(() => {
  jest.useRealTimers();
});

test('shows only the events on the selected day', async () => {
  await render(<App />);
  expect(screen.getByText('12 AM')).toBeOnTheScreen();
  const eventDate = new Date('2019-05-19T19:15:00.000Z');
  const eventDay = format(eventDate, 'd');
  const otherDay = eventDay === '19' ? '20' : '19';
  await fireEvent.press(screen.getByText(eventDay));
  expect(screen.getByText('event one, david toman')).toBeOnTheScreen();
  await fireEvent.press(screen.getByText(otherDay));
  expect(screen.queryByText('event one, david toman')).toBeNull();
  await fireEvent.press(screen.getByText(eventDay));
  expect(screen.getByText('event one, david toman')).toBeOnTheScreen();
});

test('keeps the draft through repeat and alert selection and adds it to the day', async () => {
  await render(<App />);
  await fireEvent.press(screen.getByText('21'));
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
  expect(screen.getByText('Planning').parent).toHaveStyle({ height: 60 });
  expect(screen.getByText('2019/05/21 Tue')).toBeOnTheScreen();
  await fireEvent.press(screen.getByText('22'));
  expect(screen.queryByText('Planning')).toBeNull();
  await fireEvent.press(screen.getByText('21'));
  expect(screen.getByText('Planning')).toBeOnTheScreen();
});

test('keeps a late event on the selected date and excludes the next midnight', async () => {
  jest.setSystemTime(new Date(2019, 4, 19, 23, 45));
  await render(<App />);
  await fireEvent.press(screen.getByText('21'));
  await fireEvent.press(screen.getByText('Add'));
  await fireEvent.press(screen.getByText('Cancel'));
  expect(screen.getByText('2019/05/21 Tue')).toBeOnTheScreen();
  await fireEvent.press(screen.getByText('Add'));
  await fireEvent.changeText(
    screen.getByPlaceholderText(' Title'),
    'Late event',
  );
  await fireEvent.press(screen.getByText('Add'));
  expect(screen.getByText('Late event').parent).toHaveStyle({
    top: 23 * 60 + 7,
    height: 60,
  });
  await fireEvent.press(screen.getByText('22'));
  expect(screen.queryByText('Late event')).toBeNull();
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
