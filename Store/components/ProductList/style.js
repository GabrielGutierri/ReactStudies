import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: { flex: 1 },

  picker: {
    backgroundColor: '#f0f0f0',
    margin: 16,
    borderRadius: 8,
    paddingHorizontal: 12
  },

  productList: {
    width: '100%',
    height: '100%',
    paddingHorizontal: '5%',
    marginTop: '5%',
  },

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
  },

  actionButtons: {
    justifyContent: 'center',
    alignItems: 'center'
  }
});


export default styles;
