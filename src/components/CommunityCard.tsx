
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import colors from '../constants/colors';
import { community } from '../data/dummyData';

const CommunityCard = () => {
  const [isMember, setIsMember] = useState(true);
  const [following, setFollowing] = useState(true);

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.flagBox}>
          <Text style={styles.flag}>{community.flag}</Text>
        </View>

        <View style={styles.details}>
          <Text style={styles.name}>{community.name}</Text>
          <Text style={styles.badge}>{community.category}</Text>
          <Text style={styles.members}>{community.members}</Text>
        </View>
      </View>

      <Text style={styles.description}>
        {community.description}
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.memberButton}
          onPress={() => setIsMember(!isMember)}
        >
          <Text style={styles.memberText}>
            {isMember ? '✓ Member' : '+ Join'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareText}>↗ Share</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bellButton}
          onPress={() => setFollowing(!following)}
        >
          <Text style={styles.bell}>
            {following ? '♧' : '♧'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagBox: {
    height: 75,
    width: 75,
    backgroundColor: colors.gray,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  flag: {
    fontSize: 42,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 23,
    fontWeight: 'bold',
    color: colors.black,
  },
  badge: {
    color: colors.primary,
    backgroundColor: colors.lightBlue,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 15,
    alignSelf: 'flex-start',
    fontSize: 11,
    marginTop: 5,
  },
  members: {
    fontSize: 11,
    color: colors.secondaryText,
    marginTop: 5,
  },
  description: {
    fontSize: 13,
    color: colors.text,
    lineHeight: 21,
    marginTop: 16,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginTop: 17,
  },
  memberButton: {
    backgroundColor: colors.gray,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 7,
  },
  memberText: {
    fontSize: 12,
    fontWeight: '600',
  },
  shareButton: {
    backgroundColor: colors.black,
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 7,
  },
  shareText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  bellButton: {
    borderWidth: 1,
    borderColor: colors.border,
    padding: 9,
    borderRadius: 7,
  },
  bell: {
    fontSize: 15,
  },
});

export default CommunityCard;
