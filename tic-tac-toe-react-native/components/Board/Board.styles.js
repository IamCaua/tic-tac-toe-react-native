import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { alignItems: 'center' },
  status: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 20,
  },
  row: { flexDirection: 'row' },
  button: {
    marginTop: 24,
    backgroundColor: '#2c3e50',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
  },
  buttonText: { color: '#ffffff', fontSize: 18, fontWeight: '600' },
});
