import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { orangeTypes, OrangeType } from '../data/orangeData';

interface DataScreenProps {
  onNavigate: (screen: 'home' | 'data' | 'calculator' | 'liveprices') => void;
}

export default function DataScreen({ onNavigate }: DataScreenProps) {
  const [selectedOrange, setSelectedOrange] = useState<OrangeType>(orangeTypes[0]);

  const measurements = [
    { id: 1, icon: '📏', label: 'ความสูง', value: selectedOrange.height, unit: 'ซม.' },
    { id: 2, icon: '⭕', label: 'รัศมี', value: selectedOrange.radius, unit: 'ซม.' },
    { id: 3, icon: '↔️', label: 'เส้นผ่านศูนย์กลาง', value: selectedOrange.diameter, unit: 'ซม.' },
  ];

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => onNavigate('home')}
          activeOpacity={0.7}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>ข้อมูลที่จัดเก็บ</Text>
      </View>

      {/* Orange Type Selector */}
      <View style={styles.selectorContainer}>
        <Text style={styles.selectorLabel}>เลือกชนิดผลส้ม</Text>
        <View style={styles.orangeGrid}>
          {orangeTypes.map((orange) => (
            <TouchableOpacity
              key={orange.id}
              style={[
                styles.orangeButton,
                selectedOrange.id === orange.id && styles.orangeButtonSelected
              ]}
              onPress={() => setSelectedOrange(orange)}
              activeOpacity={0.7}
            >
              <View style={[styles.orangeColorBox, { backgroundColor: orange.color }]} />
              <Text style={styles.orangeName}>{orange.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Selected Orange Info */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>{selectedOrange.name}</Text>
        <Text style={styles.infoDescription}>{selectedOrange.description}</Text>
      </View>

      {/* Orange Image */}
      <View style={styles.imageContainer}>
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imagePlaceholderText}>🍊</Text>
        </View>
      </View>

      {/* Measurements */}
      <View style={styles.measurementsContainer}>
        <Text style={styles.measurementsTitle}>ขนาดและมิติ</Text>
        
        {measurements.map((item) => (
          <View key={item.id} style={styles.measurementCard}>
            <View style={styles.measurementIcon}>
              <Text style={styles.measurementIconText}>{item.icon}</Text>
            </View>
            <View style={styles.measurementContent}>
              <Text style={styles.measurementLabel}>{item.label}</Text>
              <Text style={styles.measurementValue}>
                {item.value} {item.unit}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Price Info */}
      <View style={styles.priceCard}>
        <Text style={styles.priceLabel}>ราคาต่อกิโลกรัม</Text>
        <Text style={styles.priceValue}>฿{selectedOrange.pricePerKg}</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButtonText: {
    fontSize: 24,
    color: '#334155',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  selectorContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  selectorLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 12,
  },
  orangeGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  orangeButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  orangeButtonSelected: {
    borderColor: '#f97316',
    backgroundColor: '#fff7ed',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orangeColorBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    marginBottom: 8,
  },
  orangeName: {
    fontSize: 11,
    fontWeight: '500',
    color: '#334155',
    textAlign: 'center',
  },
  infoCard: {
    marginHorizontal: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#fff7ed',
    borderWidth: 1,
    borderColor: '#fed7aa',
    marginBottom: 24,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  imagePlaceholder: {
    width: 160,
    height: 160,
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
    fontSize: 80,
  },
  measurementsContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  measurementsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 16,
  },
  measurementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  measurementIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  measurementIconText: {
    fontSize: 24,
  },
  measurementContent: {
    flex: 1,
  },
  measurementLabel: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 2,
  },
  measurementValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  priceCard: {
    marginHorizontal: 24,
    marginBottom: 32,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#10b981',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  priceLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
});
