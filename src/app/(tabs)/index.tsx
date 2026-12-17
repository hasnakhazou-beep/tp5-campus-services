
import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Accueil() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>
        Bienvenue à CampusServices
      </Text>

      <Text style={styles.description}>
        Découvrez les différents services de notre campus.
      </Text>

      <Link href="/services" style={styles.bouton}>
        Voir les services
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  titre: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#003796',
    marginBottom: 15,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
  },
  bouton: {
    backgroundColor: '#003796',
    color: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    overflow: 'hidden',
  },
});
