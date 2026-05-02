import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, ScrollView, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

const debuggerHost = Constants.expoConfig?.hostUri;
const localIp = debuggerHost?.split(':')[0] || '10.0.2.2';
const API_URL = `http://${localIp}:5000`;

export default function LeaderboardScreen() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.get(`${API_URL}/api/users/leaderboard`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchLeaderboard();
  };

  if(loading) {
    return (
      <LinearGradient colors={['#0f172a', '#1e1b4b']} style={styles.container}>
        <ActivityIndicator color="#10b981" style={{marginTop: 50}} />
      </LinearGradient>
    );
  }

  const getRankGradient = (index) => {
    switch(index) {
      case 0: return ['#fbbf24', '#d97706']; // Gold
      case 1: return ['#e2e8f0', '#94a3b8']; // Silver
      case 2: return ['#f59e0b', '#b45309']; // Bronze
      default: return ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)'];
    }
  };

  const getRankColor = (index) => {
    switch(index) {
      case 0: return '#fff';
      case 1: return '#0f172a';
      case 2: return '#fff';
      default: return '#94a3b8';
    }
  };

  return (
    <LinearGradient colors={['#020617', '#1e1b4b', '#312e81']} style={styles.container}>
      <Text style={styles.header}>Leaderboard 🏆</Text>
      <ScrollView 
        contentContainerStyle={[styles.listContainer, { paddingBottom: 100 }]}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fbbf24" />}
        showsVerticalScrollIndicator={false}
      >
        {users.map((u, i) => (
          <View key={u._id} style={[styles.cardWrapper, i < 3 && styles.topThreeWrapper]}>
            <LinearGradient 
              colors={getRankGradient(i)} 
              style={[styles.row, i < 3 && styles.topThreeRow]}
              start={{x:0, y:0}} end={{x:1, y:1}}
            >
              <View style={styles.rankCol}>
                <Text style={[styles.rank, { color: getRankColor(i) }]}>{i === 0 ? '👑' : i + 1}</Text>
              </View>
              <View style={styles.nameCol}>
                <Text style={[styles.name, { color: i < 3 && i !== 1 ? '#fff' : i === 1 ? '#0f172a' : '#f8fafc' }]}>{u.name}</Text>
              </View>
              <View style={styles.pointsCol}>
                <Text style={[styles.points, { color: i < 3 && i !== 1 ? '#fff' : i === 1 ? '#0f172a' : '#10b981' }]}>{u.points} pts</Text>
              </View>
            </LinearGradient>
          </View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 36, fontWeight: '900', color: '#fff', marginBottom: 35, marginTop: 40, textAlign: 'center', textShadowColor: '#fcd34d', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 20 },
  listContainer: { paddingBottom: 20 },
  cardWrapper: { marginBottom: 12 },
  topThreeWrapper: { shadowColor: '#facc15', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.4, shadowRadius: 15, elevation: 12, marginBottom: 18 },
  topThreeRow: { borderRadius: 16, borderWidth: 0, transform: [{ scale: 1.02 }] },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 20, paddingHorizontal: 20, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  rankCol: { width: 50, alignItems: 'center', justifyContent: 'center' },
  rank: { fontSize: 24, fontWeight: '900' },
  nameCol: { flex: 1 },
  name: { fontSize: 18, fontWeight: '800', letterSpacing: 0.5 },
  pointsCol: { paddingLeft: 10 },
  points: { fontSize: 18, fontWeight: '900' }
});
