import * as React from 'react';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import getEnv from './config';


const { create_url, forgot_url, api } = getEnv(process.env.NODE_ENV);

const createLink = () => {
  Linking.openURL(create_url)
    .catch(err => console.error("An error occurred", err));
};

const forgotLink = () => {
  Linking.openURL(forgot_url)
    .catch(err => console.error("An error occurred", err));
};

const handleLogin = async (user, password, navigation, setUserToken) => {

  try {
    const value = { email: user, password: password };
    const response = await fetch(api + '/login', {
      method: "POST",
      mode: "cors",
      cache: "no-cache",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
      },
      redirect: "follow",
      referrerPolicy: "no-referrer",
      body: JSON.stringify(value),
    });
    if (!response.ok) {
      console.log(response);
      throw new Error('Sunucu hatası');
    }
    const data = await response.json();
    await SecureStore.setItemAsync('userToken', data.token);
    setUserToken('data.token');
    await navigation.navigate('Index');

  } catch (error) {
    console.error('Giriş işlemi sırasında bir hata oluştu:', error);
  }
};

export default function App() {
  const [user, onChangeUser] = React.useState('');
  const [password, onChangePass] = React.useState('');
  return (
    <View style={styles.container}>

      <LinearGradient
        // Background Linear Gradient
        colors={['#0271B0', 'transparent']}
        style={styles.background}
      />
      <View>
        <Image style={styles.bgPic} source={require('./img/plane.png')} />
      </View>

      <View style={[{flexDirection:'row',paddingBottom:20}]}>
        <Image source={require('./img/logo.png')} />
        <Image source={require('./img/globe.png')} />
      </View>

      <Text style={styles.text}>Login with your account</Text>

      <TextInput
        style={styles.textInput}
        clearTextOnFocus
        onChangeText={text => onChangeUser(text)}
        value={user}
        placeholder='User Mail'
      />
      <TextInput
        style={styles.textInput}
        clearTextOnFocus
        onChangeText={text => onChangePass(text)}
        value={password}
        placeholder='Password'
        secureTextEntry
      />

      <TouchableOpacity
        style={[styles.button]}
        onPress={() => {
          handleLogin(user, password, navigation, setUserToken);
        }}
      >
        <Text style={[styles.text,{marginRight:5}]}>Submit
        </Text>
        <Image style={{ width:15, height:15}} source={require('./img/send.png')}/>
  
       
  
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.goWeb]}
        onPress={createLink}
      >
        <Text style={[styles.text, { paddingTop: 6, fontSize: 13 }]}>Create an Account</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.goWeb]}
        onPress={forgotLink}
      >
        <Text style={[styles.text, { paddingTop: 6, fontSize: 13 }]}>Forgot my Password</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#011847',
  },
  background: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '180%',
  },

  text: {
    backgroundColor: 'transparent',
    fontSize: 15,
    color: '#fff',
    textAlign: 'center',
  },
  bgPic: {
    tintColor: 'white',
    width: 300,
    height: 300
  },
  textInput: {
    width: '70%',
    height: 35,
    borderWidth: 0.5,
    borderRadius: 15,
    paddingLeft: 15,
    margin: 10,
    color: 'grey',
    backgroundColor: '#fff',
    marginLeft: 35,
    marginRight: 35,
  },
  button: {
    width: '70%',
    marginTop:9,
    borderWidth: 2,
    borderWidth: 0.5,
    borderRadius: 15,
    height: 35,
    justifyContent:'center', 
    backgroundColor: '#4E92AC', 
    flexDirection:'row', 
    paddingTop:8 
  },

  goWeb: {
    textAlign: 'center',
    width: 200,
    borderWidth: 1,
    borderRadius: 15,
    borderColor:'#fff',
    height: 30,
    marginTop:19
  },
});
