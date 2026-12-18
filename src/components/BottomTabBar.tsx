
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import colors from '../constants/colors';

const tabs = [
  { name: 'Home', icon: '⌂' },
  { name: 'Communities', icon: '♧' },
  { name: 'Messages', icon: '✉' },
  { name: 'Notifications', icon: '♧' },
  { name: 'Profile', icon: '●' },
];

type Props = {
  active: string;
  onChange: (tab: string) => void;
};

const BottomTabBar = ({ active, onChange }: Props) => {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          style={styles.tab}
          onPress={() => onChange(tab.name)}
        >
          <Text
            style={[
              styles.icon,
              active === tab.name && styles.active,
            ]}
          >
            {tab.icon}
          </Text>
          <Text
            style={[
              styles.label,
              active === tab.name && styles.active,
            ]}
          >
            {tab.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 65,
    backgroundColor: colors.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 21,
    color: colors.secondaryText,
  },
  label: {
    fontSize: 9,
    marginTop: 3,
    color: colors.secondaryText,
  },
  active: {
    color: colors.primary,
    fontWeight: 'bold',
  },
});

export default BottomTabBar;
