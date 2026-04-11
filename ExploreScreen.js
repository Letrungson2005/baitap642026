import React from 'react';
import { StyleSheet, View, Image, ScrollView, SafeAreaView, TouchableOpacity, Text } from 'react-native';

export default function ExploreScreen({ navigation }) {
  // Danh sách sản phẩm
  const products = [
    { id: 1, name: 'Egg Chicken Red', desc: '4pcs, Price', price: '$1.99', img: require('./assets/trungnhieu.png') },
    { id: 2, name: 'Egg Chicken White', desc: '180g, Price', price: '$1.50', img: require('./assets/trungit.png') },
    { id: 3, name: 'Egg Pasta', desc: '30gm, Price', price: '$15.99', img: require('./assets/mixanh.png') },
    { id: 4, name: 'Egg Noodles', desc: '2L, Price', price: '$15.99', img: require('./assets/mido.png') },
    { id: 5, name: 'Mayonnais Eggless', desc: '1pc, Price', price: '$4.99', img: require('./assets/lomauxanh.png') },
    { id: 6, name: 'Egg Noodles', desc: '1pc, Price', price: '$15.99', img: require('./assets/mitim.png') },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header: Tìm kiếm và Nút lọc */}
      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <Image source={require('./assets/Search.png')} style={styles.searchIcon} />
          <Text style={styles.searchText}>Egg</Text>
        </View>
        {/* SỬA TÊN TRANG: 'FilterPage' thành 'Filter' */}
        <TouchableOpacity onPress={() => navigation.navigate('Filter')}>
          <Image source={require('./assets/loc.png')} style={styles.iconLoc} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.grid}>
          {products.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.imageWrapper}>
                <Image source={item.img} style={styles.productImg} resizeMode="contain" />
              </View>
              <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.productDesc}>{item.desc}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.productPrice}>{item.price}</Text>
                {/* Bấm vào dấu + sẽ dẫn sang trang Cart (Giỏ hàng) */}
                <TouchableOpacity 
                  style={styles.addButton}
                  onPress={() => navigation.navigate('Cart')}
                >
                  <Text style={styles.addText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Thanh Menu dưới cùng (Tab Bar) */}
      <View style={styles.bottomTab}>
        {/* Nút Shop */}
        <TouchableOpacity style={styles.tabItem}>
          <Image source={require('./assets/thanhchon.png')} style={styles.tabIcon} />
          <Text style={styles.tabLabel}>Shop</Text>
        </TouchableOpacity>

        {/* Nút Explore */}
        <TouchableOpacity style={styles.tabItem}>
          <Image source={require('./assets/loc.png')} style={[styles.tabIcon, {tintColor: '#53B175'}]} />
          <Text style={[styles.tabLabel, {color: '#53B175'}]}>Explore</Text>
        </TouchableOpacity>

        {/* Nút Cart - SỬA TÊN: 'CartPage' thành 'Cart' */}
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('Cart')}
        >
          <Image source={require('./assets/thanhchon.png')} style={styles.tabIcon} />
          <Text style={styles.tabLabel}>Cart</Text>
        </TouchableOpacity>

        {/* Nút Favourite - SỬA TÊN: 'FavouritePage' thành 'Favourite' */}
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('Favourite')}
        >
          <Image source={require('./assets/thanhchon.png')} style={styles.tabIcon} />
          <Text style={styles.tabLabel}>Favourite</Text>
        </TouchableOpacity>

        {/* Nút Account - Trang này chưa có nên tạm thời để ExplorePage */}
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('ExplorePage')}
        >
          <Image source={require('./assets/thanhchon.png')} style={styles.tabIcon} />
          <Text style={styles.tabLabel}>Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  searchRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginTop: 10, marginBottom: 10 },
  searchBar: { flex: 1, flexDirection: 'row', backgroundColor: '#F2F3F2', borderRadius: 12, padding: 12, alignItems: 'center' },
  searchIcon: { width: 18, height: 18, marginRight: 10 },
  searchText: { fontSize: 16, color: '#181725' },
  iconLoc: { width: 25, height: 25, marginLeft: 15 },
  scrollContent: { paddingHorizontal: 15, paddingBottom: 70 }, // Tăng padding bottom để không bị menu che
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', borderWidth: 1, borderColor: '#E2E2E2', borderRadius: 18, padding: 12, marginBottom: 15 },
  imageWrapper: { width: '100%', height: 100, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  productImg: { width: '90%', height: '90%' },
  productName: { fontSize: 16, fontWeight: 'bold', color: '#181725' },
  productDesc: { fontSize: 12, color: '#7C7C7C', marginVertical: 4 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  productPrice: { fontSize: 18, fontWeight: '600' },
  addButton: { backgroundColor: '#53B175', width: 35, height: 35, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  addText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  bottomTab: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    borderTopWidth: 1, 
    borderTopColor: '#E2E2E2', 
    paddingVertical: 10, 
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0
  },
  tabItem: { alignItems: 'center' },
  tabIcon: { width: 24, height: 24 },
  tabLabel: { fontSize: 10, marginTop: 4, color: '#181725' }
});