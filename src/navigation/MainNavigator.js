import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';

// Placeholder Screens
// import AboutUsScreen from '../screens/AboutUsScreen';

const Drawer = createDrawerNavigator();

const MainNavigator = () => {
    return (
        <Drawer.Navigator>
            <Drawer.Screen
                name="Dashboard"
                component={TabNavigator}
                options={{ headerShown: false }}
            />
            {/* <Drawer.Screen name="AboutUs" component={AboutUsScreen} /> */}
        </Drawer.Navigator>
    );
};

export default MainNavigator;
