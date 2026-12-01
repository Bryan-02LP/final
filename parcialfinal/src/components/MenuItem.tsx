import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
  showChevron?: boolean;
};

export default function MenuItem({ icon, label, onPress, showChevron = true }: Props) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <Ionicons name={icon} size={20} color="#2b2f45" />
      <Text style={styles.label}>{label}</Text>
      {showChevron && <Ionicons name="chevron-forward" size={16} color="#8a8fa3" />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  label: { flex: 1, marginLeft: 14, fontSize: 16, color: '#2b2f45' },
});