import React, { Component } from 'react';
import { View, Alert } from 'react-native';
import CalendarStrip from './CalendarStrip';

class SwipeableHeader extends Component {
  render() {
    const { mainStyle } = styles;

    return (
      <View style={mainStyle}>
        <CalendarStrip
          selectedDate={this.props.selectedDate}
          onPressDate={this.props.onSelectDate}
          onPressGoToday={this.props.onSelectDate}
          onSwipeDown={() => {
            Alert.alert('onSwipeDown');
          }}
          markedDate={['2018-05-04', '2018-05-15', '2018-06-04', '2018-05-01']}
        />
      </View>
    );
  }
}

const styles = {
  mainStyle: {
    backgroundColor: 'white',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexDirection: 'row',
    height: 110,
    borderTopWidth: 0,
    borderColor: '#ddd',
    position: 'relative',
  },
};

export default SwipeableHeader;
