import React, { Component } from 'react';
import { View, TouchableOpacity, Text, Button } from 'react-native';

class RepeatPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      return: '< New Event',
      repeat: 'Repeat',
      // selected:'',
      Never: 'Never',
      everyDay: 'Every Day',
      everyWeek: 'Every Week',
      every2Week: 'Every 2 Weeks',
      everyMonth: 'Every Month',
      choiceR: props.route.params?.choiceR, // 0->never, 1->everyday, 2->every week, 3->every 2 weeks, 4->everyMonth
    };
    this.goSelect = this.goSelect.bind(this);
  }

  goSelect(value) {
    this.props.navigation.popTo(
      'AddEvent',
      { choiceR: value },
      { merge: true },
    );
  }

  render() {
    const goNewEvent = () => this.props.navigation.goBack();

    const { mainStyle, headerStyle, frequencyStyle, textStyle, choiceStyle } =
      styles;
    return (
      <View style={mainStyle}>
        <View style={headerStyle}>
          <Button
            color={'#6d775c'}
            onPress={goNewEvent}
            title={this.state.return}
          />
          <Text style={styles.heading}>{this.state.repeat}</Text>
        </View>

        <TouchableOpacity
          style={styles.firstOption}
          onPress={() => this.goSelect('Never')}
        >
          <View style={frequencyStyle}>
            <Text style={textStyle}>{this.state.Never}</Text>
            {this.state.choiceR === 'Never' ? (
              <Text style={choiceStyle}>😆</Text>
            ) : null}
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => this.goSelect('Every Day')}
        >
          <View style={frequencyStyle}>
            <Text style={textStyle}>{this.state.everyDay}</Text>
            {this.state.choiceR === 'Every Day' ? (
              <Text style={choiceStyle}>😆</Text>
            ) : null}
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => this.goSelect('Every Week')}
        >
          <View style={frequencyStyle}>
            <Text style={textStyle}>{this.state.everyWeek}</Text>
            {this.state.choiceR === 'Every Week' ? (
              <Text style={choiceStyle}>😆</Text>
            ) : null}
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => this.goSelect('Every 2 Weeks')}
        >
          <View style={frequencyStyle}>
            <Text style={textStyle}>{this.state.every2Week}</Text>
            {this.state.choiceR === 'Every 2 Weeks' ? (
              <Text style={choiceStyle}>😆</Text>
            ) : null}
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => this.goSelect('Every Month')}
        >
          <View style={frequencyStyle}>
            <Text style={textStyle}>{this.state.everyMonth}</Text>
            {this.state.choiceR === 'Every Month' ? (
              <Text style={choiceStyle}>😆</Text>
            ) : null}
          </View>
        </TouchableOpacity>
      </View>
    );
  }
}

const styles = {
  heading: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#474c3d',
    marginLeft: 40,
    top: -7,
  },
  firstOption: { marginTop: 15 },
  option: { marginTop: -8 },

  mainStyle: {
    flex: 1,
    backgroundColor: 'white',
  },
  headerStyle: {
    backgroundColor: 'white',
    alignItems: 'baseline',
    flexDirection: 'row',
    height: 90,
    paddingTop: 45,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    elevation: 2,
    position: 'relative',
  },
  frequencyStyle: {
    backgroundColor: '#f0f7e8',
    justifyContent: 'space-between',
    margin: 8,
    marginBottom: 3,
    height: 40,
    alignItems: 'center',
    flexDirection: 'row',
  },
  textStyle: {
    fontSize: 15,
    color: '#474c3d',
    marginLeft: 5,
  },
  choiceStyle: {
    color: '#474c3d',
    marginRight: 5,
  },
};

export default RepeatPage;
