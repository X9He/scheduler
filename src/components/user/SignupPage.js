import React, { Component } from 'react';
import { Text, View, TextInput, Image } from 'react-native';

class SignupPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nameText: '',
      email: '',
      password: '',
      confirmation: '',
      focusPW: false,
    };
  }

  render() {
    const { mainStyle } = styles;
    const goToLogin = () => {
      this.props.navigation.navigate('LoginPage');
    };
    return (
      <View style={styles.screen}>
        <View style={mainStyle}>
          <Text style={styles.heading}>Sign Up</Text>

          <Text style={styles.nameLabel}>Name:</Text>
          <TextInput
            style={styles.input}
            placeholder=" Input your name ;)"
            onChangeText={name => this.setState({ name })}
            value={this.state.name}
            editable={true}
            maxLength={40}
          />

          <Text style={styles.fieldLabel}>Email:</Text>
          <TextInput
            style={styles.input}
            placeholder=" Input your email ;)"
            onChangeText={email => this.setState({ email })}
            value={this.state.email}
            editable={true}
            maxLength={40}
          />

          <Text style={styles.fieldLabel}>Password:</Text>
          <Text style={styles.passwordHint}>
            Your password should be between 8-16 alphanumeric and include at
            least 1 number & 1 capital letter.
          </Text>
          <TextInput
            style={styles.input}
            secureTextEntry={true}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
            placeholder=" Set your password :) "
            onChangeText={password => this.setState({ password })}
            value={this.state.password}
            editable={true}
            maxLength={16}
          />
          <Text style={styles.fieldLabel}>Confirmation:</Text>
          <TextInput
            style={styles.input}
            secureTextEntry={true}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
            placeholder=" Confirm your password ;)"
            onChangeText={confirmation => this.setState({ confirmation })}
            value={this.state.confirmation}
            editable={true}
            maxLength={16}
          />

          <Image style={styles.goIcon} source={require('../../img/go.png')} />
          <Text onPress={goToLogin} style={styles.loginLink}>
            Already got a account?
          </Text>
        </View>
      </View>
    );
  }
}

const styles = {
  screen: { flex: 1, backgroundColor: 'white' },
  heading: {
    fontWeight: 'bold',
    fontSize: 45,
    color: '#474c3d',
    marginTop: 90,
  },
  nameLabel: {
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: 20,
    color: '#474c3d',
  },
  input: { height: 50, backgroundColor: '#e2edcb', marginTop: 5 },
  fieldLabel: {
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: 13,
    color: '#474c3d',
  },
  passwordHint: { fontSize: 12, marginTop: 2, color: '#474c3d' },
  goIcon: { width: 35, height: 35, marginLeft: 155, marginTop: 70 },
  loginLink: { fontSize: 15, marginTop: 50, marginLeft: 93, color: '#474c3d' },

  mainStyle: {
    margin: 15,
  },
};

export default SignupPage;
