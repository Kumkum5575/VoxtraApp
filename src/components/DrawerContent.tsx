
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import colors from '../constants/colors';
import { menuItems } from '../data/dummyData';

type Props = {
  onClose: () => void;
  onNavigate: (screen: string) => void;
};

const DrawerContent = ({ onClose, onNavigate }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.logo}>Voxtra</Text>
        <TouchableOpacity onPress={onClose}>
          <Text style={styles.close}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item}
            style={styles.item}
            onPress={() => onNavigate(item)}
          >
            <Text style={styles.itemText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 20,
  },
  heading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logo: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  close: {
    fontSize: 22,
    color: colors.text,
  },
  item: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemText: {
    fontSize: 15,
    color: colors.text,
  },
});

export default DrawerContent;
