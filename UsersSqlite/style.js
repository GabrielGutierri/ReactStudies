import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff'
    },
    labelForm: {
        fontSize: 15,
        fontWeight: 'bold',
    },
    inputForm: {
        width: '80%',
        height: 50,
        borderBottomWidth: 2,
        borderColor: 'black',
        fontSize: 20,
        marginBottom: 20
    },
    formContainer: {
        alignItems: 'center',
        marginTop: '20%'
    },
    formRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '90%'
    },
    formRowContent: {
        width: '50%'
    },
    buttonContainer: {
        flexDirection: 'row',
        marginTop: 30,
        justifyContent: 'space-around',
        width: '90%'
    },
    buttonForm: {
        backgroundColor: '#999696',
        padding: 10,
        width: '30%',
        alignItems: 'center',
        borderRadius: 10
    },
    userList: {
        width: '100%',
        height: '100%',
        marginTop: '10%',
        marginLeft: '5%',
        marginRight: '5%'
    }
  });
