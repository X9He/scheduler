import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Button, View } from 'react-native';

// import Icon from 'react-native-vector-icons/FontAwesome';

const EventHeader = props => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { mainStyle } = styles;

  const goToDay = () => {
    navigation.popTo('DaySchedule', undefined, { merge: true });
  };

  return (
    <View style={[mainStyle, { paddingTop: Math.max(insets.top, 45) }]}>
      <Button
        fontSize={20}
        color={'#6d775c'}
        onPress={goToDay}
        title={props.cancelText}
      />
      <Text style={styles.heading}>New Event</Text>
      <Button
        fontSize={20}
        color={'#6d775c'}
        onPress={props.addEventToRedux}
        title={props.addText}
      />
    </View>
  );
};

const styles = {
  heading: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#474c3d',
    marginRight: 20,
    top: -7,
  },

  mainStyle: {
    backgroundColor: 'white',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexDirection: 'row',
    minHeight: 90,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    elevation: 2,
    position: 'relative',
  },
};

export default EventHeader;
