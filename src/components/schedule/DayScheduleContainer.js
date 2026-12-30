import React, { Component } from 'react';
import { View, ScrollView } from 'react-native';
import { addDays, startOfDay } from 'date-fns';
import DefaultHourTemplate from './DefaultHourTemplate';
import Header from '../Header';
import SwipeableHeader from './SwipeableHeader';
import { connect } from 'react-redux';
import Event from '../Event';

const minutesSinceMidnight = date => date.getHours() * 60 + date.getMinutes();

class DayScheduleContainer extends Component {
  selectDate = date => {
    this.props.navigation.setParams({ selectedDate: date.toISOString() });
  };

  generateEvents(selectedDate) {
    const dayStart = startOfDay(selectedDate);
    const nextDay = addDays(dayStart, 1);
    return this.props.events.map((item, index) => {
      const begin = new Date(item.beginTime);
      const end = new Date(item.endTime);
      if (begin >= nextDay || end <= dayStart || end <= begin) {
        return null;
      }

      // Clip overnight events to the visible local day.
      const startMinute = begin < dayStart ? 0 : minutesSinceMidnight(begin);
      const endMinute = end >= nextDay ? 24 * 60 : minutesSinceMidnight(end);
      const eventStyle = {
        position: 'absolute',
        width: '80%',
        left: 63,
        backgroundColor: item.eventColor,
        zIndex: 20,
        height: Math.max(1, endMinute - startMinute),
        top: startMinute + 7,
      };
      return <Event key={index} eventStyle={eventStyle} title={item.title} />;
    });
  }

  render() {
    const { dayScheduleMainBody } = styles;
    const selectedDate = new Date(
      this.props.route.params?.selectedDate ?? Date.now(),
    );

    return (
      <View style={dayScheduleMainBody}>
        <Header
          selectedDate={selectedDate.toISOString()}
          userText={'User'}
          dayText={'Day'}
          weekText={'Week'}
          monText={'Month'}
          searchText={'Search'}
          addText={'Add'}
        />
        <SwipeableHeader
          selectedDate={selectedDate}
          onSelectDate={this.selectDate}
        />
        <ScrollView style={dayScheduleMainBody}>
          {this.generateEvents(selectedDate)}
          <View>
            <DefaultHourTemplate hourText={'12 AM'} />
            <DefaultHourTemplate hourText={'  1 AM'} />
            <DefaultHourTemplate hourText={'  2 AM'} />
            <DefaultHourTemplate hourText={'  3 AM'} />
            <DefaultHourTemplate hourText={'  4 AM'} />
            <DefaultHourTemplate hourText={'  5 AM'} />
            <DefaultHourTemplate hourText={'  6 AM'} />
            <DefaultHourTemplate hourText={'  7 AM'} />
            <DefaultHourTemplate hourText={'  8 AM'} />
            <DefaultHourTemplate hourText={'  9 AM'} />
            <DefaultHourTemplate hourText={'10 AM'} />
            <DefaultHourTemplate hourText={'11 AM'} />
            <DefaultHourTemplate hourText={'12 PM'} />
            <DefaultHourTemplate hourText={'  1 PM'} />
            <DefaultHourTemplate hourText={'  2 PM'} />
            <DefaultHourTemplate hourText={'  3 PM'} />
            <DefaultHourTemplate hourText={'  4 PM'} />
            <DefaultHourTemplate hourText={'  5 PM'} />
            <DefaultHourTemplate hourText={'  6 PM'} />
            <DefaultHourTemplate hourText={'  7 PM'} />
            <DefaultHourTemplate hourText={'  8 PM'} />
            <DefaultHourTemplate hourText={'  9 PM'} />
            <DefaultHourTemplate hourText={'10 PM'} />
            <DefaultHourTemplate hourText={'11 PM'} />
            <DefaultHourTemplate hourText={'12 PM'} />
            <DefaultHourTemplate hourText={''} />
          </View>
        </ScrollView>
      </View>
    );
  }
}

const styles = {
  eventParentStyle: {
    backgroundColor: 'white',
    position: 'absolute',
  },
  dayScheduleMainBody: {
    flex: 1,
    backgroundColor: 'white',
    position: 'relative',
  },
};

const mapStateToProps = state => {
  return { events: state.events };
};

export default connect(mapStateToProps)(DayScheduleContainer);
