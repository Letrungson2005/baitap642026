import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import tất cả các màn hình bạn đã tạo
import ExploreScreen from './ExploreScreen'; 
import FilterScreen from './FilterScreen';
import CartScreen from './CartScreen'; 
import FavouriteScreen from './FavouriteScreen'; // Màn hình yêu thích


const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="ExplorePage" 
        screenOptions={{ headerShown: false }}
      >
        {/* Trang chính: Khám phá */}
        <Stack.Screen name="ExplorePage" component={ExploreScreen} />
        
        {/* Trang bộ lọc */}
        <Stack.Screen name="FilterPage" component={FilterScreen} />
        
        {/* Trang giỏ hàng */}
        <Stack.Screen name="CartPage" component={CartScreen} /> 

        {/* Trang yêu thích */}
        <Stack.Screen name="FavouritePage" component={FavouriteScreen} />

       

      </Stack.Navigator>
    </NavigationContainer>
  );
}