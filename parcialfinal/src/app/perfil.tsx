import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MenuItem from '../components/MenuItem';
import ProfileHeader from '../components/ProfileHeader';

export default function Perfil() {
  return (
    <View style={styles.container}>
      <ProfileHeader
        name="Sadek Hossen"
        email="sadekbranding@gmail.com"
        avatarUrl="https://i.pravatar.cc/150?img=12"
        notifications={3}
      />

      <View style={[styles.card, { marginTop: 24 }]}>
        <MenuItem icon="person-circle-outline" label="Account setting" showChevron={false} />
      </View>

      <View style={[styles.card, { marginTop: 16 }]}>
        <MenuItem icon="language-outline" label="Language" />
        <MenuItem icon="chatbubble-ellipses-outline" label="Feedback" />
        <MenuItem icon="star-outline" label="Rate us" />
        <MenuItem icon="arrow-up-circle-outline" label="New Version" />
      </View>

      <TouchableOpacity style={styles.logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={styles.tabBar}>
        <Ionicons name="home-outline" size={26} color="#2b2f45" />
        <Ionicons name="document-text-outline" size={26} color="#2b2f45" />
        <Ionicons name="person" size={26} color="#22a860" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20, paddingTop: 60 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  logout: {
    alignSelf: 'center',
    backgroundColor: '#e84545',
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 8,
    marginTop: 32,
  },
  logoutText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    elevation: 8,
  },
});