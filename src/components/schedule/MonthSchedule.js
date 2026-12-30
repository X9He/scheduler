import React, { Component } from 'react';
import { View, ScrollView } from 'react-native';
import Header from '../Header';

class MonthSchedule extends Component {
  render() {
    const { MonthScheduleMainBody } = styles;
    return (
      <View style={MonthScheduleMainBody}>
        <Header
          userText={'User'}
          dayText={'Day'}
          weekText={'Week'}
          monText={'Month'}
          searchText={'Search'}
          addText={'Add'}
        />
        <ScrollView style={MonthScheduleMainBody} />
      </View>
    );
  }
}

const styles = {
  MonthScheduleMainBody: {
    backgroundColor: 'white',
  },
};

export default MonthSchedule;
