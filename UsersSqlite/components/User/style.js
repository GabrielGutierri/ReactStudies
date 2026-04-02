import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    userCard: {
        backgroundColor: '#999696',
        flexDirection: 'row',
        height: 80,
        alignItems: 'center',
        margin: 10,
        borderRadius: 5,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 3,
        width: '80%',
        justifyContent: 'space-between'
    },
    userTexts: {
        justifyContent: 'center'
    },
    userName: {
        fontSize: 20,
        marginLeft: 40,
        fontWeight: 'bold'
    },
    userEmail: {
        fontSize: 15,
        marginLeft: 45
    },
    actionButtons: {
        width: '30%',
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    icon: {
        width: 20,
        height: 20,
    }
});

export default styles;
