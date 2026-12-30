import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Button, View } from 'react-native';
import { MenuView } from '@react-native-menu/menu';
// import Icon from 'react-native-vector-icons/FontAwesome';

const Header = props => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { viewStyleRo, viewStyleLe, viewStyleRi } = styles;

  return (
    <View style={[viewStyleRo, { paddingTop: Math.max(insets.top, 42) }]}>
      <View style={viewStyleLe}>
        <MenuView
          actions={[
            { id: 'account', title: 'Account', attributes: { disabled: true } },
            { id: 'profile', title: 'Profile', attributes: { disabled: true } },
            { id: 'settings', title: 'Setting' },
            { id: 'login', title: 'Sign In' },
          ]}
          onPressAction={({ nativeEvent }) => {
            if (nativeEvent.event === 'login') navigation.navigate('LoginPage');
          }}
        >
          <Text accessibilityRole="button" style={styles.userButton}>
            {props.userText}
          </Text>
        </MenuView>

        <Button
          color={'#6d775c'}
          onPress={() => navigation.navigate('DaySchedule')}
          title={props.dayText}
        />
        <Button
          color={'#b0c18f'}
          onPress={() => navigation.navigate('WeekSchedule')}
          title={props.weekText}
        />
        <Button
          color={'#b0c18f'}
          onPress={() => navigation.navigate('MonthSchedule')}
          title={props.monText}
        />
      </View>
      <View style={viewStyleRi}>
        <Button
          color={'#6d775c'}
          onPress={() => navigation.navigate('SearchPage')}
          title={props.searchText}
        />
        <Button
          color={'#6d775c'}
          onPress={() =>
            navigation.navigate('AddEvent', {
              selectedDate: props.selectedDate,
            })
          }
          title={props.addText}
        />
      </View>
    </View>
  );
};

const styles = {
  userButton: {
    paddingHorizontal: 8,
    color: '#6d775c',
    fontSize: 18,
  },
  viewStyleRo: {
    backgroundColor: 'white',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 80,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.2,
    // elevation: 2,
    // position: 'relative'
  },
  viewStyleLe: {
    backgroundColor: 'white',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    position: 'relative',
  },
  viewStyleRi: {
    backgroundColor: 'white',
    justifyContent: 'flex-end',
    alignItems: 'center',
    flexDirection: 'row',
    position: 'relative',
  },
};

export default Header;
