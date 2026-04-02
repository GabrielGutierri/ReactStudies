import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: { flex: 1 },
    picker: { backgroundColor: '#f0f0f0', margin: 16 },
    item: {
      backgroundColor: '#fff',
      padding: 16,
      marginBottom: 12,
      borderRadius: 8,
      elevation: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    text: { fontSize: 16 },
    productList: {
      width: '100%',
      height: '100%',
      marginTop: '5%',
      marginLeft: '5%',
      marginRight: '5%'
  }
  });
