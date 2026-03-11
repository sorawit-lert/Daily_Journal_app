import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

/* ===== TYPE ===== */
export type Journal = {
  id: string;
  title: string;
  dateTime: string;
  text: string;
};

type Props = {
  goAdd: () => void;
  goEdit: (item: Journal) => void;
};

export default function HomeScreen({ goAdd, goEdit }: Props) {
  const [journals, setJournals] = useState<Journal[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await AsyncStorage.getItem('journals');
    setJournals(data ? JSON.parse(data) : []);
  };

  const deleteJournal = (id: string) => {
    Alert.alert('ลบบันทึก', 'ต้องการลบบันทึกนี้หรือไม่?', [
      { text: 'ยกเลิก', style: 'cancel' },
      {
        text: 'ลบ',
        style: 'destructive',
        onPress: async () => {
          const newData = journals.filter(j => j.id !== id);
          setJournals(newData);
          await AsyncStorage.setItem('journals', JSON.stringify(newData));
        },
      },
    ]);
  };

  const renderItem = useCallback(({ item }: { item: Journal }) => (
    <View style={styles.card}>
      <TouchableOpacity 
        style={styles.cardContent} 
        onPress={() => goEdit(item)}
        activeOpacity={0.7}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.titleText}>{item.title || 'ไม่มีหัวข้อ'}</Text>
          <Text style={styles.dateText}>{item.dateTime}</Text>
        </View>
        
        <Text style={styles.bodyText} numberOfLines={3}>
          {item.text}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => deleteJournal(item.id)}
      >
        <Text style={styles.deleteText}>🗑️ ลบ</Text>
      </TouchableOpacity>
    </View>
  ), [journals]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>📔 My Journals</Text>
          <Text style={styles.subHeader}>บันทึกเรื่องราวในแต่ละวันของคุณ</Text>
        </View>

        <FlatList
          data={journals}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyEmoji}>✍️</Text>
              <Text style={styles.emptyText}>เริ่มเขียนบันทึกแรกของคุณกันเลย</Text>
            </View>
          }
        />

        {/* Floating Action Button */}
        <TouchableOpacity 
            style={styles.fab} 
            onPress={goAdd}
            activeOpacity={0.8}
        >
          <Text style={styles.fabIcon}>+</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FD', // สีพื้นหลังขาวนวล
  },
  container: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1C2E',
    letterSpacing: -0.5,
  },
  subHeader: {
    fontSize: 14,
    color: '#717685',
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100, // เผื่อที่ให้ FAB
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 16,
    padding: 18,
    // Shadow สำหรับ iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    // Shadow สำหรับ Android
    elevation: 3,
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'column',
    marginBottom: 8,
  },
  titleText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1C2E',
    marginBottom: 2,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#A0A4B1',
    textTransform: 'uppercase',
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4A4D57',
  },
  deleteBtn: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F2F6',
    alignItems: 'flex-end',
  },
  deleteText: {
    color: '#FF4757',
    fontWeight: '600',
    fontSize: 13,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 30,
    backgroundColor: '#4B7BEC',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#4B7BEC',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  fabIcon: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '300',
    marginTop: -2,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#A0A4B1',
    textAlign: 'center',
  },
});