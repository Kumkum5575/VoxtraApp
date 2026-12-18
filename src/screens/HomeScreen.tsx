
import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import Header from '../components/Header';
import CommunityCard from '../components/CommunityCard';
import PostCard from '../components/PostCard';
import DrawerContent from '../components/DrawerContent';
import BottomTabBar from '../components/BottomTabBar';

import colors from '../constants/colors';
import { posts, communityTabs } from '../data/dummyData';

const HomeScreen = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Feed');
  const [bottomTab, setBottomTab] = useState('Home');
  const [communityFilter, setCommunityFilter] = useState('ACTIVE');

  const handleNavigate = (screen: string) => {
    setDrawerOpen(false);
    setBottomTab(screen);
  };

  return (
    <View style={styles.container}>
      <Header onMenuPress={() => setDrawerOpen(true)} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.breadcrumb}>
          Home / Communities / India
        </Text>

        <CommunityCard />

        {/* Community Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabs}
        >
          {communityTabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Community Feed */}
        {activeTab === 'Feed' && (
          <View>
            <Text style={styles.sectionTitle}>
              Community Feed
            </Text>

            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </View>
        )}

        {/* Other Community Tabs */}
        {activeTab !== 'Feed' && (
          <View style={styles.emptyCard}>
            <Text style={styles.sectionTitle}>
              {activeTab}
            </Text>

            <Text style={styles.emptyText}>
              {activeTab} will appear here.
            </Text>
          </View>
        )}

        {/* Communities Section */}
        <View style={styles.sideCard}>
          <Text style={styles.sectionTitle}>
            Communities
          </Text>

          <View style={styles.filterRow}>
            {['NEW', 'ACTIVE', 'POPULAR'].map((filter) => (
              <TouchableOpacity
                key={filter}
                onPress={() => setCommunityFilter(filter)}
              >
                <Text
                  style={[
                    styles.filter,
                    communityFilter === filter &&
                      styles.selectedFilter,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.communityRow}>
            <Text style={styles.flag}>🇮🇳</Text>

            <View>
              <Text style={styles.communityName}>
                India
              </Text>

              <Text style={styles.subtitle}>
                Active 3 days ago
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.seeAll}>
            <Text style={styles.seeAllText}>
              SEE ALL
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomTabBar
        active={bottomTab}
        onChange={setBottomTab}
      />

      {/* Drawer Overlay */}
      {drawerOpen && (
        <View style={styles.drawerOverlay}>
          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={() => setDrawerOpen(false)}
          />

          <View style={styles.drawer}>
            <DrawerContent
              onClose={() => setDrawerOpen(false)}
              onNavigate={handleNavigate}
            />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    padding: 15,
    paddingBottom: 25,
  },

  breadcrumb: {
    fontSize: 12,
    color: colors.primary,
    marginBottom: 14,
  },

  tabs: {
    marginTop: 20,
    marginBottom: 20,
    maxHeight: 45,
  },

  tab: {
    paddingVertical: 11,
    paddingHorizontal: 15,
    marginRight: 5,
  },

  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },

  tabText: {
    color: colors.secondaryText,
    fontSize: 13,
  },

  activeTabText: {
    color: colors.black,
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 14,
  },

  emptyCard: {
    padding: 20,
    backgroundColor: colors.white,
    borderRadius: 10,
    marginBottom: 18,
  },

  emptyText: {
    color: colors.secondaryText,
    fontSize: 13,
  },

  sideCard: {
    padding: 16,
    backgroundColor: colors.white,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 15,
  },

  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  filter: {
    fontSize: 11,
    color: colors.secondaryText,
    paddingBottom: 7,
  },

  selectedFilter: {
    color: colors.primary,
    fontWeight: 'bold',
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },

  communityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  flag: {
    fontSize: 32,
  },

  communityName: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  subtitle: {
    color: colors.secondaryText,
    fontSize: 11,
    marginTop: 4,
  },

  seeAll: {
    backgroundColor: colors.gray,
    alignSelf: 'flex-start',
    padding: 10,
    borderRadius: 6,
    marginTop: 18,
  },

  seeAllText: {
    fontSize: 11,
    fontWeight: 'bold',
  },

  drawerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    zIndex: 10,
  },

  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  drawer: {
    width: '82%',
    maxWidth: 320,
    height: '100%',
    backgroundColor: colors.white,
  },
});

export default HomeScreen;