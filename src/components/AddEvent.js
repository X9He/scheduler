import React, { Component } from 'react';
import {
  Platform,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';
import { addHours, format } from 'date-fns';
import Toast from 'react-native-toast-message';
import { addEvent } from '../actions/EventAction';
import EventHeader from './EventHeader';
import { connect } from 'react-redux';

class AddEvent extends Component {
  constructor(props) {
    super(props);
    const now = new Date();
    const start = new Date(props.route.params?.selectedDate ?? now);
    const hour = now.getHours() + Math.round(now.getMinutes() / 60);
    start.setHours(Math.min(hour, 23), 0, 0, 0);
    this.state = {
      titleT: '',
      locationT: '',
      noteT: '',
      allDay: false,
      chosenSDate: start,
      chosenEDate: addHours(start, 1),
      start: false,
      end: false,
    };
  }

  addEventToRedux = () => {
    if (!this.state.titleT) {
      Toast.show({ type: 'error', text1: 'Title must not be empty!' });
      return;
    }
    if (this.state.chosenEDate <= this.state.chosenSDate) {
      this.setEDate(this.state.chosenEDate);
      return;
    }
    this.props.addEventToState({
      title: this.state.titleT,
      beginTime: this.state.chosenSDate.toJSON(),
      endTime: this.state.chosenEDate.toJSON(),
      eventType: 1,
      eventColor: '#F4AFAB',
      requireNotification: true,
    });
    this.props.navigation.popTo('DaySchedule', {
      selectedDate: this.state.chosenSDate.toISOString(),
    });
  };

  static roundFiveMinutes(date) {
    const coeff = 1000 * 60 * 5;
    return new Date(Math.round(date.getTime() / coeff) * coeff);
  }

  setSDate = date => {
    const start = AddEvent.roundFiveMinutes(date);
    this.setState(previous => ({
      chosenSDate: start,
      chosenEDate:
        previous.chosenEDate > start
          ? previous.chosenEDate
          : addHours(start, 1),
    }));
  };

  setEDate = date => {
    const end = AddEvent.roundFiveMinutes(date);
    if (end <= this.state.chosenSDate) {
      Toast.show({
        type: 'error',
        text1: 'End time must be after start time!',
      });
      return;
    }
    this.setState({ chosenEDate: end });
  };

  showPicker = field => {
    if (Platform.OS === 'android') {
      const start = field === 'start';
      DateTimePickerAndroid.open({
        mode: 'date',
        value: start ? this.state.chosenSDate : this.state.chosenEDate,
        onValueChange: (_event, day) =>
          DateTimePickerAndroid.open({
            mode: 'time',
            value: day,
            onValueChange: (_timeEvent, time) =>
              start ? this.setSDate(time) : this.setEDate(time),
          }),
      });
      return;
    }
    this.setState(previous => ({
      start: field === 'start' && !previous.start,
      end: field === 'end' && !previous.end,
    }));
  };

  render() {
    const { titleStyle, selectStyle1, selectStyle2 } = styles;
    const { navigation, route } = this.props;
    const { choiceR, choiceA } = route.params ?? {};

    return (
      <ScrollView style={styles.screen}>
        <View>
          <EventHeader
            addEventToRedux={this.addEventToRedux}
            cancelText={'Cancel'}
            addText={'Add'}
          />
          <View style={titleStyle}>
            <TextInput
              style={styles.titleInput}
              placeholder=" Title"
              value={this.state.titleT}
              onChangeText={titleT => this.setState({ titleT })}
              editable={true}
              maxLength={40}
            />
            <TextInput
              style={styles.locationInput}
              placeholder=" Location"
              value={this.state.locationT}
              onChangeText={locationT => this.setState({ locationT })}
              editable={true}
              maxLength={40}
            />
          </View>

          <View style={selectStyle1}>
            <Text style={styles.rowLabel}>All-day</Text>
            <Switch
              style={styles.allDaySwitch}
              value={this.state.allDay}
              onValueChange={allDay => this.setState({ allDay })}
            />
          </View>

          {/*begin time datet picker*/}

          <TouchableOpacity onPress={() => this.showPicker('start')}>
            <View style={selectStyle2}>
              <Text style={styles.rowLabel}>Starts</Text>
              <Text style={styles.dateValue}>
                {format(this.state.chosenSDate, 'MMMM d, yyyy   h:mm a')}
              </Text>
            </View>
          </TouchableOpacity>
          {this.state.start ? (
            <DateTimePicker
              mode="datetime"
              display="spinner"
              minuteInterval={5}
              value={this.state.chosenSDate}
              onValueChange={(_, date) => this.setSDate(date)}
            />
          ) : null}

          {/*end time date picker*/}
          <TouchableOpacity onPress={() => this.showPicker('end')}>
            <View style={selectStyle2}>
              <Text style={styles.rowLabel}>Ends</Text>
              <Text style={styles.dateValue}>
                {format(this.state.chosenEDate, 'MMMM d, yyyy   h:mm a')}
              </Text>
            </View>
          </TouchableOpacity>
          {this.state.end ? (
            <DateTimePicker
              mode="datetime"
              display="spinner"
              minuteInterval={5}
              value={this.state.chosenEDate}
              onValueChange={(_, date) => this.setEDate(date)}
            />
          ) : null}

          <TouchableOpacity
            onPress={() => navigation.navigate('RepeatPage', { choiceR })}
          >
            <View style={selectStyle2}>
              <Text style={styles.rowLabel}>Repeat</Text>
              <Text style={styles.choiceValue}>{choiceR} &gt;</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('AlertPage', { choiceA })}
          >
            <View style={selectStyle2}>
              <Text style={styles.rowLabel}>Alert</Text>
              <Text style={styles.choiceValue}>{choiceA} &gt;</Text>
            </View>
          </TouchableOpacity>

          <View style={titleStyle}>
            <TextInput
              style={styles.notesInput}
              placeholder=" Notes"
              multiline={true}
              numberOfLines={5}
              onChangeText={noteT => this.setState({ noteT })}
              value={this.state.noteT}
              editable={true}
              maxLength={250}
            />
          </View>
        </View>
      </ScrollView>
    );
  }
}

const styles = {
  screen: { flex: 1, backgroundColor: 'white' },
  titleInput: { height: 40, backgroundColor: '#f0f7e8', marginTop: 15 },
  locationInput: { height: 40, backgroundColor: '#f0f7e8', marginTop: 3 },
  rowLabel: { fontSize: 15, color: '#474c3d', marginLeft: 5 },
  allDaySwitch: { marginRight: 5 },
  dateValue: { fontSize: 15, color: '#474c3d', marginRight: 5 },
  choiceValue: { fontSize: 15, color: '#acafa7', marginRight: 5 },
  notesInput: { height: 150, backgroundColor: '#f0f7e8', marginTop: 50 },

  titleStyle: {
    backgroundColor: 'white',
    margin: 8,
    marginBottom: 30,
  },
  selectStyle1: {
    backgroundColor: '#f0f7e8',
    justifyContent: 'space-between',
    margin: 8,
    marginBottom: 3,
    height: 40,
    alignItems: 'center',
    flexDirection: 'row',
  },
  selectStyle2: {
    backgroundColor: '#f0f7e8',
    justifyContent: 'space-between',
    marginLeft: 8,
    marginRight: 8,
    height: 40,
    marginBottom: 3,
    alignItems: 'center',
    flexDirection: 'row',
  },
};

export default connect(null, { addEventToState: addEvent })(AddEvent);
