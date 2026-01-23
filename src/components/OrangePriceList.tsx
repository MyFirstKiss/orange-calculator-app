/**
 * Mobile-compatible version of OrangePriceList for React Native
 * Fetches live orange prices from FastAPI backend
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';

// TypeScript interface for orange price data
interface OrangePrice {
  name: string;
  grade: string;
  price_min: number;
  price_max: number;
  unit: string;
}

// Get local IP for mobile access (change this to your computer's local IP)
const API_URL = 'http://192.168.1.150:8000/oranges';

const OrangePriceList: React.FC = () => {
  const [oranges, setOranges] = useState<OrangePrice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  // Fetch data from backend
  const fetchOrangePrices = async () => {
    try {
      setError(null);
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: OrangePrice[] = await response.json();
      setOranges(data);
      setLastUpdate(new Date());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'ไม่สามารถเชื่อมต่อกับ backend ได้';
      setError(errorMessage);
      console.error('Error fetching orange prices:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchOrangePrices();
  }, []);

  // Pull to refresh handler
  const onRefresh = () => {
    setRefreshing(true);
    fetchOrangePrices();
  };

  // Group oranges by variety
  const groupOrangesByVariety = (): { [key: string]: OrangePrice[] } => {
    const groups: { [key: string]: OrangePrice[] } = {};

    oranges.forEach((orange) => {
      let variety = 'อื่นๆ';
      
      if (orange.name.includes('แมนดาริน')) {
        variety = 'ส้มแมนดาริน';
      } else if (orange.name.includes('เขียวหวาน')) {
        variety = 'ส้มเขียวหวาน';
      } else if (orange.name.includes('สายน้ำผึ้ง')) {
        variety = 'ส้มสายน้ำผึ้ง';
      }

      if (!groups[variety]) {
        groups[variety] = [];
      }
      groups[variety].push(orange);
    });

    return groups;
  };

  // Format date
  const formatDate = (date: Date) => {
    return date.toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.centerContainer}>
        <View style={styles.loadingCard}>
          <ActivityIndicator size="large" color="#ff6b35" />
          <Text style={styles.loadingText}>กำลังโหลดข้อมูล...</Text>
          <Text style={styles.loadingSubtext}>กรุณารอสักครู่</Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <View style={styles.errorCard}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorTitle}>เกิดข้อผิดพลาด</Text>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.errorHint}>ตรวจสอบว่า Backend ทำงานอยู่หรือไม่</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchOrangePrices}>
            <Text style={styles.retryButtonText}>🔄 ลองอีกครั้ง</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const groupedData = groupOrangesByVariety();

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#ff6b35']} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🍊 ราคาส้มเรียลไทม์</Text>
        <Text style={styles.headerSubtitle}>ข้อมูลจากตลาดไท</Text>
        {lastUpdate && (
          <Text style={styles.updateTime}>อัพเดท: {formatDate(lastUpdate)}</Text>
        )}
      </View>

      {/* Grouped Orange List */}
      {Object.keys(groupedData).length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🍊</Text>
          <Text style={styles.emptyTitle}>ไม่พบข้อมูลส้ม</Text>
          <Text style={styles.emptyText}>ลองรีเฟรชข้อมูลใหม่อีกครั้ง</Text>
        </View>
      ) : (
        Object.entries(groupedData).map(([variety, items]) => (
          <View key={variety} style={styles.varietyGroup}>
            <Text style={styles.varietyTitle}>{variety}</Text>
            {items.map((orange, index) => (
              <View key={index} style={styles.priceCard}>
                <View style={styles.priceCardHeader}>
                  <Text style={styles.orangeName}>{orange.name}</Text>
                  <View style={styles.gradeBadge}>
                    <Text style={styles.gradeText}>{orange.grade}</Text>
                  </View>
                </View>
                <View style={styles.priceCardBody}>
                  <View style={styles.priceRange}>
                    <Text style={styles.priceLabel}>ราคา:</Text>
                    <Text style={styles.priceValue}>
                      {orange.price_min === orange.price_max
                        ? `${orange.price_min} บาท`
                        : `${orange.price_min} - ${orange.price_max} บาท`}
                    </Text>
                  </View>
                  <Text style={styles.unit}>หน่วย: {orange.unit}</Text>
                </View>
              </View>
            ))}
          </View>
        ))
      )}

      {/* Refresh Button */}
      <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
        <Text style={styles.refreshButtonText}>🔄 รีเฟรช</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff9f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff9f5',
    padding: 20,
  },
  header: {
    backgroundColor: '#ff6b35',
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#ffe8df',
  },
  updateTime: {
    fontSize: 12,
    color: '#ffe8df',
    marginTop: 5,
  },
  loadingCard: {
    backgroundColor: '#ffffff',
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  loadingSubtext: {
    marginTop: 8,
    fontSize: 14,
    color: '#999',
  },
  errorCard: {
    backgroundColor: '#ffffff',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    maxWidth: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d32f2f',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorHint: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#ff6b35',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  varietyGroup: {
    marginBottom: 20,
  },
  varietyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff6b35',
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 10,
  },
  priceCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  priceCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  orangeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  gradeBadge: {
    backgroundColor: '#4caf50',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  gradeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  priceCardBody: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 10,
  },
  priceRange: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  priceValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff6b35',
  },
  unit: {
    fontSize: 12,
    color: '#999',
  },
  emptyContainer: {
    padding: 60,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 72,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  refreshButton: {
    backgroundColor: '#ff6b35',
    marginHorizontal: 15,
    marginVertical: 20,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  refreshButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default OrangePriceList;
