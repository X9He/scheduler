import React, { Component } from 'react';
import { View, ScrollView } from 'react-native';
import DefaultHourTemplate from './DefaultHourTemplate';
import Header from '../Header';
import SwipeableHeader from './SwipeableHeader';
import { connect } from 'react-redux';
import Event from '../Event';

class DayScheduleContainer extends Component {
  generateEvents() {
    return this.props.events.map((item, index) => {
      let curStyle = {};
      curStyle.position = 'absolute';
      curStyle.width = '80%';
      curStyle.left = 63;
      curStyle.backgroundColor = item.eventColor;
      curStyle.zIndex = 20;

      let midnight = new Date(item.beginTime);
      midnight.setHours(0, 0, 0, 0);
      let beginTime = new Date(item.beginTime);
      let endTime = new Date(item.endTime);

      curStyle.height = (endTime - beginTime) / 1000 / 60;
      curStyle.top = (beginTime - midnight) / 1000 / 60 + 7;
      return <Event key={index} eventStyle={curStyle} title={item.title} />;
    });
  }

  render() {
    const { dayScheduleMainBody } = styles;

    return (
      <View style={dayScheduleMainBody}>
        <Header
          userText={'User'}
          dayText={'Day'}
          weekText={'Week'}
          monText={'Month'}
          searchText={'Search'}
          addText={'Add'}
        />
        <SwipeableHeader />
        <ScrollView style={dayScheduleMainBody}>
          {this.generateEvents()}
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
