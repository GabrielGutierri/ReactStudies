import { StatusBar } from 'expo-status-bar';
import { Text, View, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { styles } from './style';
import { useState, useEffect } from 'react';
import UserComponent from './components/User';
import * as validations from './utils/validations';
import * as DbService from './services/DbService';

export default function App() {

  //Gabriel Gutierri da Costa   RA: 082200014
  const [code, setCode] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [users, setUsers] = useState([]);

  async function initialSetup() {
    try {
      await DbService.createTable();
      await loadData();
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    initialSetup(); // method required since await cannot be used directly here
  }, []);

  async function loadData() {
    try {
      let users = await DbService.getAllUsers();
      setUsers(users);
    } catch (e) {
      alert(e.toString());
    }
  }

  async function save() {
    try {
      if (name == '') {
        alert('Name is required');
        return;
      }
      if (password != confirmPassword) {
        alert('Passwords do not match!');
        return;
      }
      if (password.length < 5) {
        alert('Password must be longer than 5 characters');
        return;
      }
      if (validations.validateEmail(email) == false) {
        alert('Email format is incorrect');
        return;
      }
      if (validations.validatePassword(password) == false) {
        alert('Password must have at least 1 uppercase letter and 1 numeric value');
        return;
      }

      let isNewRecord = false;
      let userCode = code;

      if (!code || code === 0) {
        isNewRecord = true;
        userCode = await DbService.getLastCode() + 1;
      }

      let user = {
        code: userCode,
        name: name,
        email: email,
        password: password
      };

      if (isNewRecord == true) {
        await DbService.addUser(user);
      } else {
        await DbService.updateUser(user);
      }

      clear();
      await loadData();
    } catch (e) {
      alert(e.toString());
    }
  }

  function clear() {
    setCode(0);
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  }

  async function remove(code) {
    await DbService.deleteUser(code);
    await loadData();
  }

  async function edit(code) {
    console.log(code);
    let user = await DbService.getUser(code);
    setCode(user.code);
    setName(user.name);
    setEmail(user.email);
    setPassword(user.password);
  }

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <View style={styles.formRow}>
          <View style={styles.formRowContent}>
            <Text style={styles.labelForm}>Name:</Text>
            <TextInput style={styles.inputForm} value={name} onChangeText={(text) => setName(text)}></TextInput>
          </View>
          <View style={styles.formRowContent}>
            <Text style={styles.labelForm}>Email:</Text>
            <TextInput style={styles.inputForm} value={email} keyboardType='email-address' onChangeText={(text) => setEmail(text)}></TextInput>
          </View>
        </View>
        <View style={styles.formRow}>
          <View style={styles.formRowContent}>
            <Text style={styles.labelForm}>Password:</Text>
            <TextInput style={styles.inputForm} secureTextEntry={true} value={password} onChangeText={(text) => setPassword(text)}></TextInput>
          </View>
          <View style={styles.formRowContent}>
            <Text style={styles.labelForm}>Confirm password:</Text>
            <TextInput style={styles.inputForm} secureTextEntry={true} value={confirmPassword} onChangeText={(text) => setConfirmPassword(text)}></TextInput>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.buttonForm} onPress={save}>
            <Text style={styles.labelForm}>Save</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonForm} onPress={clear}>
            <Text style={styles.labelForm}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView style={styles.userList}>
        {
          users.map((user, index) => (
            <UserComponent user={user} key={index} onDelete={remove} onEdit={edit}> </UserComponent>
          ))
        }
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}
