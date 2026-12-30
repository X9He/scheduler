import React, { Component } from 'react';
import { Pressable, Text, TextInput, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

class SearchPage extends Component {
  state = { search: '' };

  updateSearch = search => {
    this.setState({ search });
  };

  render() {
    return (
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
        <View style={styles.bar}>
          <Text style={styles.icon}>⌕</Text>
          <TextInput
            style={styles.search}
            placeholder="Type Here..."
            placeholderTextColor="#86939e"
            autoCapitalize="none"
            returnKeyType="search"
            onChangeText={this.updateSearch}
            value={this.state.search}
          />
          {this.state.search !== '' && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => this.updateSearch('')}
            >
              <Text style={styles.icon}>×</Text>
            </Pressable>
          )}
        </View>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#393e42' },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 8,
    borderRadius: 4,
    backgroundColor: '#303337',
  },
  icon: { color: '#86939e', fontSize: 24, paddingHorizontal: 10 },
  search: {
    flex: 1,
    paddingVertical: 10,
    color: 'white',
    fontSize: 18,
  },
});

export default SearchPage;
