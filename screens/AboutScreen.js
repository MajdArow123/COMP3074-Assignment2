import { Pressable, StyleSheet, Text, View } from 'react-native';

const ACCENT = '#1E63D6';

// The drawer passes a "navigation" prop to every screen it shows.
export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>About</Text>
        <Text style={styles.name}>Mjd Arow</Text>
        <Text style={styles.detail}>Student ID: 101513153</Text>
        <Text style={styles.detail}>COMP3074 - Assignment 2</Text>

        {/* Goes back to the pay calculator screen by its route name. */}
        <Pressable
          onPress={() => navigation.navigate('Main')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Back to Pay Calculator</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F4F8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: ACCENT,
    marginBottom: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  detail: {
    fontSize: 16,
    color: '#444444',
    marginBottom: 6,
  },
  button: {
    marginTop: 20,
    backgroundColor: ACCENT,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
