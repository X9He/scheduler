import React, { Component } from 'react';
import { Text, View, TextInput, Image } from 'react-native';

class LoginPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loginText: 'Log in',
      passwordText: '',
      endText: '',
      email: '',
    };
  }
  render() {
    const { infoStyle, signupStyle } = styles;
    const goToSignup = () => {
      this.props.navigation.navigate('SignupPage');
    };
    return (
      <View style={styles.screen}>
        <View style={infoStyle}>
          <Image style={styles.icon} source={require('../../img/icon.png')} />
          <Text style={styles.heading}>Log in</Text>
          <Text style={styles.emailLabel}>USERID:</Text>
          <TextInput
            style={styles.input}
            placeholder=" e,g: xxxx@gamil.com"
            onChangeText={email => this.setState({ email })}
            value={this.state.email}
            editable={true}
            maxLength={40}
          />
          <Text style={styles.passwordLabel}>PASSWORD:</Text>

          <TextInput
            style={styles.input}
            secureTextEntry={true}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="current-password"
            placeholder=" Input your password :)"
            onChangeText={passwordText => this.setState({ passwordText })}
            editable={true}
            maxLength={16}
          />
          <Image style={styles.goIcon} source={require('../../img/go.png')} />
        </View>

        <View style={signupStyle}>
          <Text style={styles.signupPrompt}>Don't have a account?</Text>
          <Text style={styles.signupLink} onPress={goToSignup}>
            Sign up:)
          </Text>
        </View>
      </View>
    );
  }
}

const styles = {
  screen: { flex: 1, backgroundColor: 'white' },
  icon: { width: 100, height: 100, marginLeft: 140, marginBottom: 40 },
  heading: {
    fontWeight: 'bold',
    fontSize: 45,
    marginLeft: 15,
    color: '#474c3d',
  },
  emailLabel: {
    fontWeight: 'bold',
    marginLeft: 15,
    marginTop: 15,
    color: '#474c3d',
  },
  input: { height: 50, backgroundColor: '#e2edcb', margin: 15 },
  passwordLabel: { fontWeight: 'bold', marginLeft: 15, color: '#474c3d' },
  goIcon: { width: 35, height: 35, marginLeft: 170, marginTop: 40 },
  signupPrompt: { marginLeft: 87, color: '#474c3d', marginTop: 90 },
  signupLink: { color: '#9ea886', marginLeft: 3, marginTop: 90 },

  infoStyle: {
    backgroundColor: 'white',
    justifyContent: 'flex-start',
    flexDirection: 'column',
    top: 145,
    elevation: 10,
    position: 'relative',
  },
  signupStyle: {
    backgroundColor: 'white',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    elevation: 10,
    marginTop: 150,
    position: 'relative',
  },
};

export default LoginPage;
