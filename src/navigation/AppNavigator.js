import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import FavouritesScreen from '../screens/FavouritesScreen';
import DetailsScreen from '../screens/DetailsScreen';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

const MoviesStack = ({ navigation }) => (
    <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
            headerStyle: { backgroundColor: '#121212' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: 'bold' },
        }}
    >
        <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
                title: 'All Movies',
                headerLeft: () => (
                    <TouchableOpacity onPress={() => navigation.openDrawer()} style={{ marginLeft: 15 }}>
                        <Ionicons name="menu" size={28} color="white" />
                    </TouchableOpacity>
                ),
            }}
        />
        <Stack.Screen
            name="Details"
            component={DetailsScreen}
            options={({ route }) => ({ title: route.params.movieTitle || 'Movie Details' })}
        />
    </Stack.Navigator>
);
const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Drawer.Navigator
                initialRouteName="MoviesStack"
                screenOptions={{
                    headerShown: false,
                    drawerActiveTintColor: '#FFD700',
                    drawerInactiveTintColor: '#FFFFFF',
                    drawerStyle: { backgroundColor: '#1E1E1E' },
                }}
            >
                <Drawer.Screen
                    name="MoviesStack"
                    component={MoviesStack}
                    options={{
                        title: 'Movies',
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name="film-outline" size={size} color={color} />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="Favourites"
                    component={FavouritesScreen}
                    options={({ navigation }) => ({

                        headerShown: true,
                        headerTitle: 'My Favourites',
                        headerStyle: { backgroundColor: '#121212' },
                        headerTintColor: '#FFFFFF',
                        headerLeft: () => (
                            <TouchableOpacity onPress={() => navigation.openDrawer()} style={{ marginLeft: 15 }}>
                                <Ionicons name="menu" size={28} color="white" />
                            </TouchableOpacity>
                        ),
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name="heart-outline" size={size} color={color} />
                        ),
                    })}
                />
            </Drawer.Navigator>
        </NavigationContainer>
    );
};
export default AppNavigator;
