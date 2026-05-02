import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { io } from 'socket.io-client';
import Constants from 'expo-constants';

const debuggerHost = Constants.expoConfig?.hostUri;
const localIp = debuggerHost?.split(':')[0] || '10.0.2.2';
const API_URL = `http://${localIp}:5000`;

export default function TrackScreen() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchComplaints();
    const socket = io(API_URL);
    socket.on('statusUpdated', () => fetchComplaints());
    socket.on('proofUploaded', () => fetchComplaints());
    return () => socket.disconnect();
  }, []);

  const fetchComplaints = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.get(`${API_URL}/api/complaints/my-complaints`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchComplaints();
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return '#ef4444';
      case 'Assigned': return '#f59e0b';
      case 'In Progress': return '#eab308';
      case 'Resolved': return '#10b981';
      case 'Escalated': return '#8b5cf6';
      default: return '#64748b';
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.cardWrapper}>
      <LinearGradient colors={['rgba(255,255,255,0.05)', 'rgba(0,0,0,0.3)']} style={styles.card} start={{x:0,y:0}} end={{x:1,y:1}}>
        <View style={styles.cardHeader}>
          <Text style={styles.category}>{item.category}</Text>
          <View style={[styles.statusBadgeGlow, { shadowColor: getStatusColor(item.status) }]}>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '30', borderColor: getStatusColor(item.status) }]}>
              <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
            </View>
          </View>
        </View>
        <Text style={styles.desc}>{item.description}</Text>
        
        {item.image && (
          <Image source={{ uri: `${API_URL}${item.image}` }} style={styles.image} />
        )}
        
        {/* Timeline */}
        <View style={styles.timeline}>
          {item.timeline.map((t, i) => (
            <View key={i} style={styles.timelineItem}>
              <View style={[styles.dot, i === item.timeline.length - 1 && styles.dotActive]} />
              <View>
                <Text style={styles.tStatus}>{t.status}</Text>
                <Text style={styles.tNotes}>{t.notes}</Text>
              </View>
            </View>
          ))}
        </View>

        {item.proofImage && (
          <View style={styles.proofBox}>
            <Text style={styles.proofText}>Resolution Proof ✅</Text>
            <Image source={{ uri: `${API_URL}${item.proofImage}` }} style={styles.image} />
          </View>
        )}
      </LinearGradient>
    </View>
  );

  return (
    <LinearGradient colors={['#020617', '#1e1b4b', '#312e81']} style={styles.container}>
      <Text style={styles.header}>Track Record</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#38bdf8" style={{marginTop: 50}} />
      ) : (
        <FlatList
          data={complaints}
          keyExtractor={item => item._id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
          ListEmptyComponent={<Text style={styles.empty}>No complaints found.</Text>}
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#38bdf8"
        />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 36, fontWeight: '900', color: '#fff', marginBottom: 30, marginTop: 40, letterSpacing: 0.5, textShadowColor: '#38bdf8', textShadowOffset: { width:0, height:0 }, textShadowRadius: 20 },
  cardWrapper: { shadowColor: '#000', shadowOffset: { width:0, height:8 }, shadowOpacity: 0.4, shadowRadius: 15, elevation: 10, marginBottom: 25 },
  card: { borderRadius: 24, padding: 25, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  category: { color: '#fff', fontSize: 22, fontWeight: '900', letterSpacing: 0.5 },
  statusBadgeGlow: { shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.6, shadowRadius: 10, elevation: 5 },
  statusBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 25, borderWidth: 1 },
  statusText: { fontWeight: '900', fontSize: 14, letterSpacing: 1 },
  desc: { color: '#cbd5e1', marginBottom: 15, fontSize: 16, lineHeight: 24, fontWeight: '500' },
  image: { width: '100%', height: 200, borderRadius: 18, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  timeline: { borderLeftWidth: 3, borderColor: 'rgba(56, 189, 248, 0.3)', marginLeft: 16, paddingLeft: 22, marginVertical: 15 },
  timelineItem: { marginBottom: 20 },
  dot: { width: 16, height: 16, borderRadius: 8, backgroundColor: '#38bdf8', position: 'absolute', left: -31, top: 4, borderWidth: 3, borderColor: '#020617' },
  dotActive: { backgroundColor: '#10b981', shadowColor: '#10b981', shadowOffset: { width:0, height:0 }, shadowOpacity: 0.8, shadowRadius: 10, elevation: 5 },
  tStatus: { color: '#fff', fontWeight: '900', fontSize: 16 },
  tNotes: { color: '#94a3b8', fontSize: 14, marginTop: 4, fontWeight: '600' },
  proofBox: { marginTop: 15, borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.15)', paddingTop: 20 },
  proofText: { color: '#10b981', fontWeight: '900', marginBottom: 15, fontSize: 18, letterSpacing: 0.5, textShadowColor: '#10b981', textShadowOffset: { width:0, height:0 }, textShadowRadius: 10 },
  empty: { color: '#64748b', textAlign: 'center', marginTop: 50, fontSize: 20, fontWeight: '800' }
});
