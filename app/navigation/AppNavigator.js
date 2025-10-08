import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { HomeIcon, UserGroupIcon, CubeIcon, ListBulletIcon, ShoppingBagIcon } from 'react-native-heroicons/solid';
import { HomeScreen, OrderScreen, OrtherScreen, ProductScreen, UserScreen } from '../screens'

const Tab = createBottomTabNavigator();
const AppNavigation = () => {
    return (
        <Tab.Navigator 
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ color, size }) => {
                    if (route.name === 'Home') {
                        return <HomeIcon color={color} width={size} height={size} />;
                    } else if (route.name === 'Order') {
                        return <ShoppingBagIcon color={color} width={size} height={size} />;
                    } else if (route.name === 'User') {
                        return <UserGroupIcon color={color} width={size} height={size} />;
                    } else if (route.name === 'Product') {
                        return <CubeIcon color={color} width={size} height={size} />;
                    } else if (route.name === 'Orther') {
                        return <ListBulletIcon color={color} width={size} height={size} />;
                    }
                    return null;
                },
                tabBarActiveTintColor: '#007bff',
                tabBarInactiveTintColor: 'gray',
                tabBarStyle: { backgroundColor: 'white' },
            })}
        >
            <Tab.Screen 
                name="Home" 
                component={HomeScreen} 
                options={{ title: "Tổng quan" }}
            />
            <Tab.Screen 
                name="Order" 
                component={OrderScreen} 
                options={{ title: "Đơn hàng" }}
            />
            <Tab.Screen 
                name="User" 
                component={UserScreen} 
                options={{ title: "Khách hàng" }}
            />
            <Tab.Screen 
                name="Product" 
                component={ProductScreen} 
                options={{ title: "Sản phẩm" }}
            />
            <Tab.Screen 
                name="Orther" 
                component={OrtherScreen} 
                options={{ title: "Thêm" }}
            />
        </Tab.Navigator>
    )
}

export default AppNavigation