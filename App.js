import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import MainScreen from './screens/MainScreen';
import AboutScreen from './screens/AboutScreen';

const ACCENT = '#1E63D6';

// createDrawerNavigator() gives us a Drawer object with two parts:
// Drawer.Navigator (the drawer itself) and Drawer.Screen (one entry per screen).
const Drawer = createDrawerNavigator();

export default function App() {
  return (
    // NavigationContainer holds the navigation state for the whole app.
    // Every navigator must be inside it.
    <NavigationContainer>
      <StatusBar style="light" />
      <Drawer.Navigator
        // The app opens on the pay calculator screen.
        initialRouteName="Main"
        // When the Android back button is pressed on About, go back to the
        // initial route (Main) instead of closing the app.
        backBehavior="initialRoute"
        // Options shared by every screen: header colours and drawer colours.
        // The drawer adds the hamburger icon to the header automatically.
        screenOptions={{
          headerStyle: styles.header,
          headerTintColor: '#FFFFFF',
          headerTitleStyle: styles.headerTitle,
          drawerActiveTintColor: ACCENT,
        }}
      >
        <Drawer.Screen
          name="Main"
          component={MainScreen}
          // options can be a function so we get access to "navigation".
          // We use it to add an "About" button on the right side of the header.
          options={({ navigation }) => ({
            title: 'Pay Calculator',
            headerRight: () => (
              <Pressable
                onPress={() => navigation.navigate('About')}
                style={({ pressed }) => [
                  styles.headerButton,
                  pressed && styles.headerButtonPressed,
                ]}
              >
                <Text style={styles.headerButtonText}>About</Text>
              </Pressable>
            ),
          })}
        />
        <Drawer.Screen
          name="About"
          component={AboutScreen}
          options={{ title: 'About' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: ACCENT,
  },
  headerTitle: {
    fontWeight: 'bold',
  },
  headerButton: {
    marginRight: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  headerButtonPressed: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  headerButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
});
