import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  product: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    elevation: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '90%'
  },

  productTexts: {
    flex: 1,
    paddingRight: 10
  },

  nameText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4
  },

  priceText: {
    fontSize: 14,
    color: '#555'
  }
});
