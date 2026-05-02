import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

const debuggerHost = Constants.expoConfig?.hostUri;
const localIp = debuggerHost?.split(':')[0] || '10.0.2.2';
const API_URL = `http://${localIp}:5000`;
const AI_API_URL = `http://${localIp}:8000/predict`; // CNN Python API 
let categories = ['Garbage', 'Water Leakage', 'Road Damage', 'Other'];

export default function HomeScreen({ navigation }) {
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState('');
  const [code, setCode] = useState('');
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') alert('Permission to access location was denied');
    else {
      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setImage(null);
    setDescription('');
    setCode('');
    setCategory(categories[0]);
    await fetchLocation();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchLocation();
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, quality: 0.8,
    });
    
    if (!result.canceled) {
      const selectedImage = result.assets[0].uri;
      setImage(selectedImage);
      
      // Auto-analyze with CNN Model
      setLoading(true);
      try {
        const formData = new FormData();
        formData.append('file', { uri: selectedImage, name: 'issue.jpg', type: 'image/jpeg' });
        
        const aiResponse = await axios.post(AI_API_URL, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        
        const aiData = aiResponse.data;
        // { "category": "...", "confidence": 100, "remedy": "...", "advice": "..." }
        
        const formattedCategory = aiData.category.charAt(0).toUpperCase() + aiData.category.slice(1);
        if(!categories.includes(formattedCategory)) {
           categories.push(formattedCategory);
        }
        
        setCategory(formattedCategory);
        
        // Auto-populate description with AI advice
        setDescription(`AI Prediction: ${formattedCategory} (${aiData.confidence}% confidence)\n\nRemedy: ${aiData.remedy}\nAdvice: ${aiData.advice}`);
        alert(`AI analyzed the issue as ${formattedCategory}! Fields auto-populated.`);
        
      } catch (err) {
        console.error("AI Prediction Error:", err);
        // Do nothing, just continue manually
      } finally {
        setLoading(false);
      }
    }
  };

  const submitComplaint = async () => {
    if (!image) return alert('Photo is required');
    if (!location) return alert('Location still loading... please wait');
    
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const formData = new FormData();
      formData.append('image', { uri: image, name: 'issue.jpg', type: 'image/jpeg' });
      formData.append('category', category);
      formData.append('description', description);
      formData.append('lat', location.latitude);
      formData.append('lng', location.longitude);
      
      // Attempt code matching based on formatting/logic or backend will auto-detect
      if(code) formData.append('uniCode', code); // the API takes uniCode or orgCode depending, we just send uniCode and backend tries both logic
      
      await axios.post(`${API_URL}/api/complaints`, formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      alert('Issue reported successfully!');
      setImage(null); setDescription(''); setCode('');
      navigation.navigate('Track');
    } catch(err) {
      alert('Failed to submit issue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#020617', '#1e1b4b', '#312e81']} style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3b82f6" />}
      >
        <Text style={styles.headerTitle}>Report Civic Issue</Text>
        
        <TouchableOpacity style={styles.imagePickerGlow} onPress={pickImage} activeOpacity={0.8}>
          <LinearGradient colors={['rgba(56, 189, 248, 0.15)', 'rgba(139, 92, 246, 0.15)']} style={styles.imagePicker} start={{x:0, y:0}} end={{x:1, y:1}}>
            {image ? (
              <Image source={{uri: image}} style={styles.previewImage} />
            ) : (
              <View style={styles.imagePlaceholderContainer}>
                <Text style={styles.imagePlaceholderIcon}>📸</Text>
                <Text style={styles.imagePlaceholder}>Capture Evidence</Text>
                <Text style={styles.imageSubPlaceholder}>Tap to open camera</Text>
              </View>
            )}
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.label}>Select Category</Text>
        <View style={styles.categories}>
          {categories.map(c => (
            <TouchableOpacity key={c} onPress={()=>setCategory(c)} activeOpacity={0.8}>
              <LinearGradient 
                colors={category === c ? ['#3b82f6', '#8b5cf6'] : ['rgba(255,255,255,0.05)', 'rgba(0,0,0,0.3)']} 
                style={[styles.catBadge, category === c && styles.catBadgeActive]}
                start={{x:0, y:0}} end={{x:1, y:1}}
              >
                <Text style={category === c ? styles.catTextActive : styles.catText}>{c}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Issue Details</Text>
        <View style={styles.inputContainer}>
          <TextInput 
            style={styles.textArea} 
            multiline numberOfLines={4} 
            placeholder="Describe the issue in detail..." 
            placeholderTextColor="#475569"
            value={description} onChangeText={setDescription} 
          />
        </View>

        <Text style={styles.label}>Institution Code (Optional)</Text>
        <View style={styles.inputContainer}>
          <TextInput 
            style={styles.input} 
            placeholder="e.g., UNI-123 or ORG-456" 
            placeholderTextColor="#64748b"
            value={code} onChangeText={setCode} 
          />
        </View>

        <TouchableOpacity style={styles.submitBtnShadow} onPress={submitComplaint} disabled={loading} activeOpacity={0.8}>
          <LinearGradient colors={['#10b981', '#059669']} style={styles.submitBtn} start={{x:0, y:0}} end={{x:1, y:1}}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>Submit Report</Text>}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 50 },
  headerTitle: { fontSize: 36, fontWeight: '900', color: '#fff', marginBottom: 30, marginTop: 40, letterSpacing: 0.5, textShadowColor: '#3b82f6', textShadowOffset: { width:0, height:0 }, textShadowRadius: 15 },
  imagePickerGlow: { shadowColor: '#8b5cf6', shadowOffset: { width:0, height:10 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 15, marginBottom: 35 },
  imagePicker: { height: 250, borderRadius: 30, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderWidth: 2, borderColor: 'rgba(56, 189, 248, 0.4)' },
  previewImage: { width: '100%', height: '100%' },
  imagePlaceholderContainer: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  imagePlaceholderIcon: { fontSize: 50, marginBottom: 15 },
  imagePlaceholder: { color: '#38bdf8', fontSize: 24, fontWeight: '900', marginBottom: 8, letterSpacing: 1 },
  imageSubPlaceholder: { color: '#94a3b8', fontSize: 16, fontWeight: '600' },
  label: { color: '#e2e8f0', fontSize: 18, fontWeight: '800', marginBottom: 15, letterSpacing: 0.5 },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 35 },
  catBadge: { paddingVertical: 12, paddingHorizontal: 22, borderRadius: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  catBadgeActive: { borderColor: 'rgba(255,255,255,0.5)', shadowColor: '#3b82f6', shadowOffset: { width:0, height:6 }, shadowOpacity: 0.5, shadowRadius: 12, elevation: 8 },
  catText: { color: '#94a3b8', fontWeight: '800', fontSize: 15 },
  catTextActive: { color: '#fff', fontWeight: '900', letterSpacing: 0.5, fontSize: 15 },
  inputContainer: { marginBottom: 30, borderRadius: 20, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.03)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  textArea: { color: '#fff', padding: 20, height: 140, textAlignVertical: 'top', fontSize: 16, fontWeight: '500' },
  input: { color: '#fff', padding: 20, fontSize: 16, fontWeight: '500' },
  submitBtnShadow: { shadowColor: '#10b981', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 15, elevation: 12, borderRadius: 20, marginBottom: 50 },
  submitBtn: { padding: 22, borderRadius: 20, alignItems: 'center' },
  submitText: { color: '#fff', fontWeight: '900', fontSize: 20, letterSpacing: 1.5 }
});
