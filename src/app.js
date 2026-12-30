import React from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Toast from 'react-native-toast-message';
import Router from './Router';
import reducers from './reducers';

const store = configureStore({ reducer: reducers, devTools: false });

export default function App() {
  return (
    <Provider store={store}>
      <Router />
      <Toast position="bottom" visibilityTime={1000} />
    </Provider>
  );
}
