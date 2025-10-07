import { ScrollView, StyleSheet, View } from 'react-native';
import Header from '../../components/header';
import Banner from '../../components/banner'
import Categories from '../../components/categories';
import Newarrivals from '../../components/newarrivals';
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Header/>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Banner/>
      <Categories/>
      <Newarrivals/>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
 container:{
  flex:1,
  backgroundColor:'#fff'
 }
});
