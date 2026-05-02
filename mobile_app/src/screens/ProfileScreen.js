import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const userData = await AsyncStorage.getItem('user');
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (err) {
        console.error('Error loading user:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.clear();
    navigation.replace('Login');
  };

  if (loading) {
    return (
      <LinearGradient colors={['#0f172a', '#1e1b4b']} style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </LinearGradient>
    );
  }

  if (!user) {
    return (
      <LinearGradient colors={['#0f172a', '#1e1b4b']} style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>Unable to load profile. Please log in again.</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#020617', '#1e1b4b', '#4c1d95']} style={styles.container}>
      <Text style={styles.header}>Profile</Text>
      <View style={styles.cardWrapper}>
        <LinearGradient colors={['rgba(255,255,255,0.05)', 'rgba(0,0,0,0.4)']} style={styles.card}>
          <View style={styles.avatarGlow}>
            <LinearGradient colors={['#06b6d4', '#ec4899']} style={styles.avatarBorder} start={{x:0, y:0}} end={{x:1, y:1}}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{user.name?.charAt(0) || 'U'}</Text>
              </View>
            </LinearGradient>
          </View>

          <Text style={styles.name}>{user.name || 'User'}</Text>
          <Text style={styles.email}>{user.email || 'No email'}</Text>

          <View style={styles.badgesContainer}>
            <LinearGradient colors={['#6366f1', '#4f46e5']} style={styles.roleBadge} start={{x:0,y:0}} end={{x:1,y:0}}>
              <Text style={styles.roleText}>{user.role || 'USER'}</Text>
            </LinearGradient>
            
            {user.systemType && (
              <LinearGradient colors={['#10b981', '#059669']} style={styles.sysTypeBadge} start={{x:0,y:0}} end={{x:1,y:0}}>
                <Text style={styles.sysTypeText}>{user.systemType}</Text>
              </LinearGradient>
            )}

            {user.level !== undefined && (
              <LinearGradient colors={['#f59e0b', '#ea580c']} style={styles.levelBadge} start={{x:0,y:0}} end={{x:1,y:0}}>
                <Text style={styles.levelText}>Lvl {user.level}</Text>
              </LinearGradient>
            )}
          </View>
          
          <LinearGradient colors={['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.02)']} style={styles.statsPanel}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{user.points || 0}</Text>
              <Text style={styles.statLabel}>Points</Text>
            </View>
            <View style={styles.statBoxDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{user.complaintsCount || 0}</Text>
              <Text style={styles.statLabel}>Reports</Text>
            </View>
          </LinearGradient>

          <TouchableOpacity style={styles.logoutBtnShadow} onPress={handleLogout} activeOpacity={0.8}>
            <LinearGradient colors={['#ef4444', '#be123c']} style={styles.logoutBtn} start={{x:0, y:0}} end={{x:1, y:1}}>
              <Text style={styles.logoutText}>Log Out</Text>
            </LinearGradient>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  centered: { justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 36, fontWeight: '900', color: '#fff', marginBottom: 30, marginTop: 40, letterSpacing: 1 },
  errorText: { color: '#94a3b8', fontSize: 16, textAlign: 'center', marginBottom: 20 },
  cardWrapper: { shadowColor: '#000', shadowOffset: { width: 0, height: 15 }, shadowOpacity: 0.5, shadowRadius: 30, elevation: 15 },
  card: { borderRadius: 30, padding: 30, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  avatarGlow: { shadowColor: '#ec4899', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 30, elevation: 10, marginBottom: 20 },
  avatarBorder: { width: 110, height: 110, borderRadius: 55, justifyContent: 'center', alignItems: 'center', padding: 4 },
  avatar: { width: '100%', height: '100%', borderRadius: 55, backgroundColor: '#020617', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 42, fontWeight: '900', color: '#fff' },
  name: { fontSize: 30, fontWeight: '900', color: '#fff', marginBottom: 5, letterSpacing: 0.5 },
  email: { fontSize: 16, color: '#06b6d4', marginBottom: 25, fontWeight: '600' },
  badgesContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 35 },
  roleBadge: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 25 },
  roleText: { color: '#fff', fontWeight: 'bold', fontSize: 13, letterSpacing: 1 },
  sysTypeBadge: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 25 },
  sysTypeText: { color: '#fff', fontWeight: 'bold', fontSize: 13, letterSpacing: 1 },
  levelBadge: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 25 },
  levelText: { color: '#fff', fontWeight: 'bold', fontSize: 13, letterSpacing: 1 },
  statsPanel: { flexDirection: 'row', width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: 40, borderRadius: 20, paddingVertical: 25, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  statBox: { alignItems: 'center', flex: 1 },
  statBoxDivider: { width: 1, height: '80%', backgroundColor: 'rgba(255,255,255,0.15)' },
  statNum: { fontSize: 36, fontWeight: '900', color: '#06b6d4' },
  statLabel: { fontSize: 15, color: '#e2e8f0', marginTop: 5, fontWeight: '700', letterSpacing: 0.5 },
  logoutBtnShadow: { shadowColor: '#ef4444', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 15, elevation: 8, width: '100%', borderRadius: 16 },
  logoutBtn: { paddingVertical: 20, borderRadius: 16, width: '100%', alignItems: 'center' },
  logoutText: { color: '#fff', fontWeight: '900', fontSize: 18, letterSpacing: 1 }
});
