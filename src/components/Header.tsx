
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import colors from '../constants/colors';

type Props = {
  onMenuPress: () => void;
};

const Header = ({ onMenuPress }: Props) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onMenuPress}>
        <Text style={styles.menu}>☰</Text>
      </TouchableOpacity>

      <Text style={styles.logo}>Voxtra</Text>

      <View style={styles.right}>
        <TouchableOpacity>
          <Text style={styles.icon}>⌕</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.icon}>✉</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.icon}>♧</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.avatar}>
          <Text style={styles.avatarText}>K</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 62,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menu: {
    fontSize: 23,
    marginRight: 13,
    color: colors.black,
  },
  logo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: colors.black,
  },
  right: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 15,
  },
  icon: {
    fontSize: 21,
    color: colors.text,
  },
  avatar: {
    height: 34,
    width: 34,
    borderRadius: 20,
    backgroundColor: colors.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontWeight: 'bold',
    color: colors.primary,
  },
});

export default Header;
