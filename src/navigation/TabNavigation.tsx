import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeStack from "./stack/HomeStack";
import CategoryStack from "./stack/CategoryStack";
import CartStack from "./stack/CartStack";
import ProfileStack from "./stack/ProfileStack";
import renderTabBarIcon from "./tabBarIcon";

const Tab = createBottomTabNavigator();

const TabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => renderTabBarIcon(route.name, focused),
        headerShown: false,
      })}
    >
      <Tab.Screen name='Home' component={HomeStack} />
      <Tab.Screen name='Categories' component={CategoryStack} />
      <Tab.Screen name='Cart' component={CartStack} />
      <Tab.Screen name='Profile' component={ProfileStack} />
    </Tab.Navigator>
  );
};
export default TabNavigation;
