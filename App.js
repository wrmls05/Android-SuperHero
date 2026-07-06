import { StatusBar } from 'expo-status-bar';
import { Text, View, Image, TextInput, FlatList, Pressable, Modal, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { styles } from "./styles/styles";

const students = [
  {
    id: '1',
    name: 'Thor',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ96BAU4TU9XUL0v3fcqsYKIQTQ9Vq3X8PlxyFlronRFg&s=10'
  },
  {
    id: '2',
    name: 'Spiderman',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcCBKeTi43LDKLaTaNGIzBTrBFucnmUQkxCaogcncGfA&s=10'
  },
  {
    id: '3',
    name: 'Captain America',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZaBE_EOeuPBpOZnlvle_MTwFccaEfIvxl0J3VoKw1PA&s=10'
  },
  {
    id: '4',
    name: 'Dr.Strange',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG-nCMwtNlvYLmQ5OsAHKuit3Q5cX4AZfcTrnzYW1m1g&s=10'
  },
  {
    id: '5',
    name: 'Wolverine ',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgjGL2sU42AwqleNZd3adeICvMf-aCBHVY780CS4Vtzg&s=10'
  },
]

export default function App() {
  const [sel, setSel] = useState(null)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  const open = (st) => {
    setSel(st)
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }

  const filteredStudents = students.filter((st) =>
    st.name.toLowerCase().includes(search.toLowerCase())
  )


  return (
    <View style={styles.container}>

      <View style={styles.searchBox}>
        <TextInput style={styles.input}
          placeholder='Search...'
          value={search}
          onChangeText={setSearch}>
        </TextInput>
      </View>

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <Pressable onPress={() => open(item)}>

            <View style={styles.row}>
              <Image source={{ uri: item.img }} style={styles.avatar}></Image>
              <Text style={styles.name}>{item.name}</Text>
            </View>

          </Pressable>
        )}
      ></FlatList>

      <Modal
        visible={!!sel}
        transparent={true}
        animationType='slide'
        onRequestClose={() => sel(null)}
      >
        <View style={styles.center}>
          {loading ? (
            <ActivityIndicator size={'small'}></ActivityIndicator>
          ) : (
            <View style={styles.content}>
              <Image style={styles.modalAvatar} source={{uri: sel?.img}}></Image>

              <Pressable
                style={styles.button}
                onPress={() => setSel(null)}>
                <Text style={styles.buttonText}>Close</Text>
              </Pressable>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}