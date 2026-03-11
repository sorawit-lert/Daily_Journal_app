import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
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
  item: Journal | null;
  goBack: () => void;
};

export default function AddEditScreen({ item, goBack }: Props) {
  const [title, setTitle] = useState(item ? item.title : '');
  const [text, setText] = useState(item ? item.text : '');

  const saveJournal = async () => {
    if (!title.trim()) {
      Alert.alert('แจ้งเตือน', 'กรุณาใส่หัวข้อ');
      return;
    }
    if (!text.trim()) {
      Alert.alert('แจ้งเตือน', 'กรุณาเขียนรายละเอียด');
      return;
    }

    const data = await AsyncStorage.getItem('journals');
    let journals: Journal[] = data ? JSON.parse(data) : [];

    if (item) {
      journals = journals.map(j =>
        j.id === item.id ? { ...j, title, text } : j
      );
    } else {
      const now = new Date();
      journals.unshift({
        id: Date.now().toString(),
        title,
        dateTime: now.toLocaleString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
        text,
      });
    }

    await AsyncStorage.setItem('journals', JSON.stringify(journals));
    goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Top Bar Navigation */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={goBack} style={styles.backButton}>
            <Text style={styles.backButtonText}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>
            {item ? 'แก้ไขบันทึก' : 'บันทึกใหม่'}
          </Text>
          <View style={{ width: 40 }} /> 
        </View>

        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView 
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
          >
            {item && (
              <View style={styles.timeBadge}>
                <Text style={styles.dateTimeText}>🕒 บันทึกเมื่อ {item.dateTime}</Text>
              </View>
            )}

            <View style={styles.inputWrapper}>
              <Text style={styles.label}>หัวข้อบันทึก</Text>
              <TextInput
                placeholder="วันนี้เป็นอย่างไรบ้าง..."
                placeholderTextColor="#A0A4B1"
                value={title}
                onChangeText={setTitle}
                style={styles.titleInput}
                returnKeyType="next"
                autoFocus={!item}
              />

              <View style={styles.divider} />

              <Text style={styles.label}>รายละเอียด</Text>
              <TextInput
                placeholder="เขียนความรู้สึกของคุณที่นี่..."
                placeholderTextColor="#A0A4B1"
                value={text}
                onChangeText={setText}
                multiline
                textAlignVertical="top"
                style={styles.contentInput}
              />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>

        {/* Floating Save Button Area */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={saveJournal}
            activeOpacity={0.8}
          >
            <Text style={styles.saveText}>บันทึกข้อมูล</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F2F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 20,
    color: '#1A1C2E',
    fontWeight: '300',
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1C2E',
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 100,
  },
  timeBadge: {
    backgroundColor: '#F8F9FD',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  dateTimeText: {
    fontSize: 12,
    color: '#717685',
    fontWeight: '500',
  },
  inputWrapper: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4B7BEC',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  titleInput: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1C2E',
    paddingVertical: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F2F6',
    marginVertical: 16,
  },
  contentInput: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4A4D57',
    minHeight: 250,
    paddingVertical: 10,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 20 : 30,
    paddingTop: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)', // Glassmorphism เบาๆ
  },
  saveButton: {
    backgroundColor: '#20BF6B',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#20BF6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  saveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});