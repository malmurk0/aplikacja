
import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
//import MyComponent from './MyComponent';
import Bmiapp from './Bmiapp';
import Licznikkaloriizposilku from './Licznikkaloriizposilku';



export function App() {
  return (
      <View style={styles.container}>
<Licznikkaloriizposilku/>



          <Bmiapp />

      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
