import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginPage from './components/user/LoginPage';
import DaySchedule from './components/schedule/DayScheduleContainer';
import AddEvent from './components/AddEvent';
import SignupPage from './components/user/SignupPage';
import RepeatPage from './components/RepeatPage';
import SearchPage from './components/SearchPage';
import AlertPage from './components/AlertPage';
import WeekSchedule from './components/schedule/WeekSchedule';
import MonthSchedule from './components/schedule/MonthSchedule';

const Stack = createNativeStackNavigator();

export default function RouterComponent() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="DaySchedule"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="LoginPage" component={LoginPage} />
        <Stack.Screen name="DaySchedule" component={DaySchedule} />
        <Stack.Screen name="WeekSchedule" component={WeekSchedule} />
        <Stack.Screen name="MonthSchedule" component={MonthSchedule} />
        <Stack.Screen name="AddEvent" component={AddEvent} />
        <Stack.Screen name="SignupPage" component={SignupPage} />
        <Stack.Screen name="SearchPage" component={SearchPage} />
        <Stack.Screen name="RepeatPage" component={RepeatPage} />
        <Stack.Screen name="AlertPage" component={AlertPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
