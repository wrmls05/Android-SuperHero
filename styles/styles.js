import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchBox: {
    padding: 12,
    marginTop: 35,
  },
  input: {
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 16,
  },
  row: {
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,

  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffff',
    width: 300,
    height: 300,
    padding: 20,
    borderRadius: 50, 
  },
  button: {
    backgroundColor: '#2196F3',
    width: 100,
    padding: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },


  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 25,
  },
  modalAvatar: {
    width: 150,
    height: 150,
    padding: 15,
    marginBottom: 20,
  },
  name: {
    fontSize: 18,
  },

});