
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import colors from '../constants/colors';

type Props = {
  post: {
    id: string;
    name: string;
    location: string;
    time: string;
    title: string;
    likes: number;
    comments: number;
  };
};

const PostCard = ({ post }: Props) => {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {post.name.charAt(0)}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.username}>
            {post.name} · 🇮🇳 {post.location}
          </Text>
          <Text style={styles.time}>{post.time}</Text>
        </View>

        <Text style={styles.more}>•••</Text>
      </View>

      <Text style={styles.title}>{post.title}</Text>

      <View style={styles.imagePlaceholder}>
        <Text style={styles.imageText}>Post Image</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => setLiked(!liked)}>
          <Text style={styles.actionText}>
            {liked ? '♥ Liked' : '♡ Like'} · {post.likes + (liked ? 1 : 0)}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.actionText}>
            ◯ Comment · {post.comments}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.actionText}>↗ Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 11,
    padding: 14,
    marginBottom: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 25,
    backgroundColor: colors.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    fontSize: 17,
    color: colors.primary,
    fontWeight: 'bold',
  },
  username: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.black,
  },
  time: {
    fontSize: 11,
    color: colors.secondaryText,
    marginTop: 4,
  },
  more: {
    fontSize: 17,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 17,
    color: colors.black,
  },
  imagePlaceholder: {
    height: 200,
    backgroundColor: '#EAEAEA',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    color: '#777777',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 17,
  },
  actionText: {
    fontSize: 11,
    color: colors.text,
  },
});

export default PostCard;
