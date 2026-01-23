import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { orangeTypes } from '../data/orangeData';

interface HomeScreenProps {
  onNavigate: (screen: 'home' | 'data' | 'calculator' | 'liveprices') => void;
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <ScrollView style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Text style={styles.iconText}>🍊</Text>
        </View>
        <Text style={styles.title}>ข้อมูลผลส้ม</Text>
        <Text style={styles.subtitle}>ระบบจัดการข้อมูลและคำนวณราคาผลส้ม</Text>
      </View>

      {/* Orange Image */}
      <View style={styles.imageContainer}>
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imagePlaceholderText}>🍊</Text>
        </View>
      </View>

      {/* Info Cards */}
      <View style={styles.infoCards}>
        <View style={[styles.card, styles.cardOrange]}>
          <Text style={styles.cardValue}>{orangeTypes.length}</Text>
          <Text style={styles.cardLabel}>ชนิด</Text>
        </View>
        <View style={[styles.card, styles.cardOrange]}>
          <Text style={styles.cardValue}>A+</Text>
          <Text style={styles.cardLabel}>เกรด</Text>
        </View>
      </View>

      {/* Menu Buttons */}
      <View style={styles.menuContainer}>
        <TouchableOpacity 
          style={[styles.menuButton, styles.menuButtonOrange]}
          onPress={() => onNavigate('liveprices')}
          activeOpacity={0.8}
        >
          <View style={styles.menuIconContainer}>
            <Text style={styles.menuIcon}>🍊</Text>
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={styles.menuTitle}>ราคาส้มเรียลไทม์</Text>
            <Text style={styles.menuSubtitle}>ข้อมูลราคาจากตลาดไท</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.menuButton, styles.menuButtonOrange]}
          onPress={() => onNavigate('data')}
          activeOpacity={0.8}
        >
          <View style={styles.menuIconContainer}>
            <Text style={styles.menuIcon}>📊</Text>
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={styles.menuTitle}>ข้อมูลที่จัดเก็บ</Text>
            <Text style={styles.menuSubtitle}>ดูขนาดและมิติของผลส้ม</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.menuButton, styles.menuButtonGreen]}
          onPress={() => onNavigate('calculator')}
          activeOpacity={0.8}
        >
          <View style={styles.menuIconContainer}>
            <Text style={styles.menuIcon}>🧮</Text>
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={styles.menuTitle}>คำนวณราคา</Text>
            <Text style={styles.menuSubtitle}>กรอกน้ำหนักเพื่อคำนวณราคา</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff9f5',
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fb923c',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  iconText: {
    fontSize: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  imagePlaceholder: {
    width: 192,
    height: 192,
    borderRadius: 24,
    backgroundColor: '#fed7aa',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  imagePlaceholderText: {
    fontSize: 96,
  },
  infoCards: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 16,
    marginBottom: 24,
  },
  card: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardOrange: {
    backgroundColor: '#fff7ed',
    borderWidth: 1,
    borderColor: '#fed7aa',
  },
  cardValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ea580c',
  },
  cardLabel: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  menuContainer: {
    paddingHorizontal: 24,
    gap: 12,
    paddingBottom: 32,
  },
  menuButton: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  menuButtonOrange: {
    backgroundColor: '#f97316',
  },
  menuButtonGreen: {
    backgroundColor: '#10b981',
  },
  menuIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuIcon: {
    fontSize: 24,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
});
