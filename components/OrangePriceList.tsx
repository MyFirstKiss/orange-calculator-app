/**
 * OrangePriceList Component for React Native (Expo)
 * Fetches and displays daily orange prices from Python backend
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

// TypeScript interface for orange price data
interface OrangePrice {
  name: string;
  grade: string;
  price_min: number;
  price_max: number;
  unit: string;
}

// Grouped data by variety
interface GroupedOranges {
  variety: string;
  items: OrangePrice[];
}

const API_URL = 'http://localhost:8000/oranges';

const OrangePriceList: React.FC = () => {
  const [oranges, setOranges] = useState<OrangePrice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);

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
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch data';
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

  // Group oranges by variety (extract variety from name)
  const groupOrangesByVariety = (): GroupedOranges[] => {
    const groups: { [key: string]: OrangePrice[] } = {};

    oranges.forEach((orange) => {
      // Extract variety name (keyword)
      let variety = 'อื่นๆ'; // Default: "Others"
      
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

    // Convert to array
    return Object.keys(groups).map((variety) => ({
      variety,
      items: groups[variety],
    }));
  };

  // Render individual orange card
  const renderOrangeCard = ({ item }: { item: OrangePrice }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.orangeName}>{item.name}</Text>
        <View style={styles.gradeBadge}>
          <Text style={styles.gradeText}>{item.grade}</Text>
        </View>
      </View>

      <View style={styles.priceContainer}>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>ราคาต่ำสุด:</Text>
          <Text style={styles.priceValue}>
            ฿{item.price_min.toFixed(2)}
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>ราคาสูงสุด:</Text>
          <Text style={styles.priceValue}>
            ฿{item.price_max.toFixed(2)}
          </Text>
        </View>
        <View style={styles.unitContainer}>
          <Text style={styles.unitText}>หน่วย: {item.unit}</Text>
        </View>
      </View>

      <View style={styles.avgPriceContainer}>
        <Text style={styles.avgPriceLabel}>ราคาเฉลี่ย:</Text>
        <Text style={styles.avgPriceValue}>
          ฿{((item.price_min + item.price_max) / 2).toFixed(2)}
        </Text>
      </View>
    </View>
  );

  // Render variety group
  const renderVarietyGroup = ({ item }: { item: GroupedOranges }) => (
    <View style={styles.groupContainer}>
      <View style={styles.groupHeader}>
        <Text style={styles.groupTitle}>{item.variety}</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{item.items.length}</Text>
        </View>
      </View>
      
      <FlatList
        data={item.items}
        renderItem={renderOrangeCard}
        keyExtractor={(orange, index) => `${orange.name}-${index}`}
        scrollEnabled={false}
      />
    </View>
  );

  // Loading state
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FF8C00" />
        <Text style={styles.loadingText}>กำลังโหลดข้อมูลราคาส้ม...</Text>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>เกิดข้อผิดพลาด</Text>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.retryText} onPress={fetchOrangePrices}>
          ลองอีกครั้ง
        </Text>
      </View>
    );
  }

  // Empty state
  if (oranges.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyIcon}>🍊</Text>
        <Text style={styles.emptyText}>ไม่พบข้อมูลราคาส้ม</Text>
      </View>
    );
  }

  const groupedData = groupOrangesByVariety();

  // Main render
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>ราคาส้มประจำวัน</Text>
        <Text style={styles.headerSubtitle}>จากตลาดไท</Text>
      </View>

      <FlatList
        data={groupedData}
        renderItem={renderVarietyGroup}
        keyExtractor={(group) => group.variety}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#FF8C00']}
            tintColor="#FF8C00"
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  headerContainer: {
    backgroundColor: '#FF8C00',
    paddingVertical: 20,
    paddingHorizontal: 16,
    paddingTop: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#FFF',
    textAlign: 'center',
    marginTop: 4,
    opacity: 0.9,
  },
  listContent: {
    padding: 16,
  },
  groupContainer: {
    marginBottom: 24,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  groupTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  countBadge: {
    backgroundColor: '#FF8C00',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  countText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  orangeName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  gradeBadge: {
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginLeft: 8,
  },
  gradeText: {
    color: '#2E7D32',
    fontSize: 12,
    fontWeight: '600',
  },
  priceContainer: {
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
  },
  priceValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  unitContainer: {
    marginTop: 4,
  },
  unitText: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  avgPriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
  },
  avgPriceLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E65100',
  },
  avgPriceValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF8C00',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  errorIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D32F2F',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryText: {
    fontSize: 16,
    color: '#FF8C00',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});

export default OrangePriceList;
