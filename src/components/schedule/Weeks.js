import React from 'react';
import { View, Text, Dimensions, StyleSheet } from 'react-native';
const width = Dimensions.get('window').width;
const Weeks = ['日', '一', '二', '三', '四', '五', '六'];
const WEEK_en = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const styles = StyleSheet.create({
  row: { width, height: 30, flexDirection: 'row' },
  day: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: 'gray', fontSize: 12 },
});

export default ({ isChinese }) => {
  const week_localized = isChinese ? Weeks : WEEK_en;
  return (
    <View style={styles.row}>
      {week_localized.map(day => (
        <View style={styles.day} key={day}>
          <Text style={styles.label}>{day}</Text>
        </View>
      ))}
    </View>
  );
};
