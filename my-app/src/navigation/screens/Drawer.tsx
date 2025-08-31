import {
    DrawerContentScrollView,
    DrawerItem,
    createDrawerNavigator,
} from '@react-navigation/drawer';
import { Home } from './Home';
import { Settings } from './Settings';

const Drawer = createDrawerNavigator();

export const HomeScreenWithDrawer = () => {
    return (
        <Drawer.Navigator
            initialRouteName='Home'
            drawerContent={props => {
                const { routeNames, index } = props.state;
                const focused = routeNames[index];
                console.log('focused', focused);

                return (
                    <DrawerContentScrollView {...props}>
                        <DrawerItem
                            label={'Home'}
                            onPress={() => {
                                props.navigation.navigate('Home');
                            }}
                            focused={focused === 'Home'}
                            activeBackgroundColor={'rgba(0, 132, 255, 0.8)'}
                            inactiveBackgroundColor={'lightgray'}
                            inactiveTintColor={'#000'}
                            activeTintColor={'#FFF'}
                            style={{ marginBottom: 2 }}
                        />
                        <DrawerItem
                            label={'Settings'}
                            onPress={() => {
                                props.navigation.navigate('Settings');
                            }}
                            focused={focused === 'Settings'}
                            activeBackgroundColor={'rgba(0, 132, 255, 0.8)'}
                            inactiveBackgroundColor={'lightgray'}
                            inactiveTintColor={'#000'}
                            activeTintColor={'#FFF'}
                            style={{ marginBottom: 2 }}
                        />
                    </DrawerContentScrollView>
                );
            }}>
            <Drawer.Screen name='Home' component={Home}
                options={{
                    drawerLabelStyle: {
                        fontSize: 16,
                    },
                    // headerShown: false
                }}
            />
            <Drawer.Screen name='Settings' component={Settings} 
                // options={{ headerShown: false }} 
            />
        </Drawer.Navigator>
    );
};