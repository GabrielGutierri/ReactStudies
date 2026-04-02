import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
    item: { borderBottomWidth: 1, paddingVertical: 10 },
    description: { fontSize: 16, fontWeight: 'bold' },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 5 },
    rowQty: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    qtyButton: {
        backgroundColor: '#ccc',
        borderRadius: 4,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginHorizontal: 5,
      },
      buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
      },
      qtyText: {
        fontSize: 16,
        minWidth: 20,
        textAlign: 'center',
      },
      rowDelete: {
        paddingRight: 20
      }
  });
