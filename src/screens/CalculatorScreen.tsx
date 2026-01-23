import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Keyboard, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { orangeTypes, OrangeType } from '../data/orangeData';

// TypeScript interface for orange price data from backend
interface OrangePriceAPI {
  name: string;
  grade: string;
  price_min: number;
  price_max: number;
  unit: string;
}

// Map backend orange data to local orange types
interface OrangeWithPrice extends OrangeType {
  apiPrice?: number; // Price from backend
}

const API_URL = 'http://192.168.1.150:8000/oranges';

interface CalculatorScreenProps {
  onNavigate: (screen: 'home' | 'data' | 'calculator' | 'liveprices') => void;
}

export default function CalculatorScreen({ onNavigate }: CalculatorScreenProps) {
  const [orangesWithPrices, setOrangesWithPrices] = useState<OrangeWithPrice[]>(orangeTypes);
  const [selectedOrange, setSelectedOrange] = useState<OrangeWithPrice>(orangeTypes[0]);
  const [weight, setWeight] = useState('');
  const [totalPrice, setTotalPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [usingBackendPrices, setUsingBackendPrices] = useState(false);

  // Fetch prices from backend
  useEffect(() => {
    fetchPricesFromBackend();
  }, []);

  const fetchPricesFromBackend = async () => {
    try {
      setLoading(true);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);
      
      const response = await fetch(API_URL, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const apiData: OrangePriceAPI[] = await response.json();
      
      // Map backend prices to local orange types
      const updatedOranges = orangeTypes.map(orange => {
        // Find matching orange from API (เกรด A only)
        const apiOrange = apiData.find(api => 
          api.name.includes(orange.name.replace('ส้ม', '')) && api.grade.includes('A')
        );
        
        if (apiOrange) {
          // Use average price from backend
          const avgPrice = (apiOrange.price_min + apiOrange.price_max) / 2;
          return {
            ...orange,
            apiPrice: avgPrice,
            pricePerKg: Math.round(avgPrice) // Update display price
          };
        }
        
        return orange;
      });
      
      setOrangesWithPrices(updatedOranges);
      setSelectedOrange(updatedOranges[0]);
      setUsingBackendPrices(true);
    } catch (error) {
      console.error('Error fetching prices:', error);
      // Keep using static prices on error
      setUsingBackendPrices(false);
    } finally {
      setLoading(false);
    }
  };

  const handleCalculate = () => {
    const weightNum = parseFloat(weight);
    if (!isNaN(weightNum) && weightNum > 0) {
      const price = weightNum * selectedOrange.pricePerKg;
      setTotalPrice(price);
      Keyboard.dismiss();
    }
  };

  const handleClear = () => {
    setWeight('');
    setTotalPrice(null);
  };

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
        <Text style={styles.title}>คำนวณราคา</Text>
      </View>

      {/* Price Source Indicator */}
      <View style={[styles.priceSourceBadge, usingBackendPrices ? styles.priceSourceLive : styles.priceSourceStatic]}>
        <Text style={styles.priceSourceText}>
          {loading ? '⏳ กำลังโหลดราคา...' : usingBackendPrices ? '✓ ราคาจาก API เรียลไทม์' : '⚠️ ใช้ราคาเริ่มต้น'}
        </Text>
        {!loading && (
          <TouchableOpacity onPress={fetchPricesFromBackend} style={styles.refreshIconButton}>
            <Text style={styles.refreshIcon}>🔄</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Orange Type Selector */}
      <View style={styles.selectorContainer}>
        <Text style={styles.selectorLabel}>เลือกชนิดผลส้ม</Text>
        <View style={styles.orangeList}>
          {orangesWithPrices.map((orange) => (
            <TouchableOpacity
              key={orange.id}
              style={[
                styles.orangeButton,
                selectedOrange.id === orange.id && styles.orangeButtonSelected
              ]}
              onPress={() => {
                setSelectedOrange(orange);
                setTotalPrice(null);
              }}
              activeOpacity={0.7}
            >
              <View style={[styles.orangeColorBox, { backgroundColor: orange.color }]} />
              <View style={styles.orangeInfo}>
                <Text style={styles.orangeNameText}>{orange.name}</Text>
                <Text style={styles.orangePriceText}>{orange.pricePerKg} บาท/กก.</Text>
              </View>
              {selectedOrange.id === orange.id && (
                <View style={styles.checkmark}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Price Info Card */}
      <View style={styles.priceInfoCard}>
        <View style={styles.priceInfoContent}>
          <Text style={styles.priceInfoLabel}>ราคาต่อกิโลกรัม</Text>
          <Text style={styles.priceInfoValue}>{selectedOrange.pricePerKg} บาท</Text>
        </View>
        <View style={styles.priceInfoIcon}>
          <Text style={styles.priceInfoIconText}>💰</Text>
        </View>
      </View>

      {/* Weight Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>⚖️ กรอกน้ำหนักผลส้ม</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="0.00"
            value={weight}
            onChangeText={setWeight}
            keyboardType="decimal-pad"
            returnKeyType="done"
            onSubmitEditing={handleCalculate}
          />
          <Text style={styles.inputUnit}>กก.</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={styles.calculateButton}
          onPress={handleCalculate}
          activeOpacity={0.8}
        >
          <Text style={styles.calculateButtonText}>คำนวณ</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.clearButton}
          onPress={handleClear}
          activeOpacity={0.8}
        >
          <Text style={styles.clearButtonText}>ล้างข้อมูล</Text>
        </TouchableOpacity>
      </View>

      {/* Result */}
      {totalPrice !== null && (
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>ราคารวมทั้งหมด</Text>
          <Text style={styles.resultValue}>{totalPrice.toFixed(2)}</Text>
          <Text style={styles.resultCurrency}>บาท</Text>
          
          <View style={styles.resultDetails}>
            <View style={styles.resultDetailRow}>
              <Text style={styles.resultDetailLabel}>ชนิด:</Text>
              <Text style={styles.resultDetailValue}>{selectedOrange.name}</Text>
            </View>
            <View style={styles.resultDetailRow}>
              <Text style={styles.resultDetailLabel}>น้ำหนัก:</Text>
              <Text style={styles.resultDetailValue}>{weight} กก.</Text>
            </View>
            <View style={styles.resultDetailRow}>
              <Text style={styles.resultDetailLabel}>ราคา/กก.:</Text>
              <Text style={styles.resultDetailValue}>{selectedOrange.pricePerKg} บาท</Text>
            </View>
          </View>
        </View>
      )}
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
  orangeList: {
    gap: 8,
  },
  orangeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    backgroundColor: '#fff',
    marginBottom: 8,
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
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
  },
  orangeInfo: {
    flex: 1,
  },
  orangeNameText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 2,
  },
  orangePriceText: {
    fontSize: 14,
    color: '#64748b',
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#f97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  priceInfoCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#10b981',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  priceInfoContent: {
    flex: 1,
  },
  priceInfoLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  priceInfoValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  priceInfoIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceInfoIconText: {
    fontSize: 32,
  },
  inputContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 12,
  },
  inputWrapper: {
    position: 'relative',
  },
  input: {
    height: 64,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingRight: 60,
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    backgroundColor: '#fff',
  },
  inputUnit: {
    position: 'absolute',
    right: 20,
    top: 22,
    fontSize: 18,
    fontWeight: '500',
    color: '#64748b',
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 24,
  },
  calculateButton: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#10b981',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  calculateButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  clearButton: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#334155',
  },
  resultCard: {
    marginHorizontal: 24,
    marginBottom: 32,
    padding: 24,
    borderRadius: 16,
    backgroundColor: '#fff7ed',
    borderWidth: 1,
    borderColor: '#fed7aa',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resultLabel: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  resultValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ea580c',
    marginBottom: 4,
  },
  resultCurrency: {
    fontSize: 20,
    color: '#334155',
    marginBottom: 16,
  },
  resultDetails: {
    width: '100%',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#fed7aa',
  },
  resultDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  resultDetailLabel: {
    fontSize: 14,
    color: '#64748b',
  },
  resultDetailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
  },
  priceSourceBadge: {
    marginHorizontal: 24,
    marginBottom: 16,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceSourceLive: {
    backgroundColor: '#d1fae5',
    borderWidth: 1,
    borderColor: '#10b981',
  },
  priceSourceStatic: {
    backgroundColor: '#fef3c7',
    borderWidth: 1,
    borderColor: '#f59e0b',
  },
  priceSourceText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0f172a',
    flex: 1,
  },
  refreshIconButton: {
    padding: 4,
  },
  refreshIcon: {
    fontSize: 18,
  },
});
