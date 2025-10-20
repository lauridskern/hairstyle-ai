import React, { useState, useRef, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import BottomSheet from '@gorhom/bottom-sheet';
import { HAIRSTYLES } from '../constants/hairstyles';
import { Hairstyle, UserImage } from '../constants/types';
import ApplyHairstylesBottomSheet from '../components/ApplyHairstylesBottomSheet';

const { width } = Dimensions.get('window');
const ITEM_SIZE = (width - 60) / 3; // 3 columns with spacing

export default function MainScreen() {
  const [selectedHairstyles, setSelectedHairstyles] = useState<Set<string>>(
    new Set()
  );
  const [userImages, setUserImages] = useState<UserImage[]>([]);
  const bottomSheetRef = useRef<BottomSheet>(null);

  const toggleHairstyle = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedHairstyles((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleApplyHairstyles = () => {
    if (selectedHairstyles.size === 0) {
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    bottomSheetRef.current?.expand();
  };

  const handleAddImage = useCallback((newImage: UserImage) => {
    setUserImages((prev) => [...prev, newImage]);
  }, []);

  const handleRemoveImage = useCallback((imageId: string) => {
    setUserImages((prev) => prev.filter((img) => img.id !== imageId));
  }, []);

  const selectedHairstylesArray = useMemo(
    () =>
      HAIRSTYLES.filter((hairstyle) => selectedHairstyles.has(hairstyle.id)),
    [selectedHairstyles]
  );

  const renderHairstyleItem = ({ item }: { item: Hairstyle }) => {
    const isSelected = selectedHairstyles.has(item.id);

    return (
      <TouchableOpacity
        style={[styles.gridItem, isSelected && styles.gridItemSelected]}
        onPress={() => toggleHairstyle(item.id)}
        activeOpacity={0.7}
      >
        {isSelected && (
          <View style={styles.checkmark}>
            <Text style={styles.checkmarkText}>✓</Text>
          </View>
        )}
        <View style={styles.emojiContainer}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
        <Text style={styles.hairstyleName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.creditCost}>{item.creditCost} credit</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Choose Hairstyles</Text>
        {selectedHairstyles.size > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{selectedHairstyles.size}</Text>
          </View>
        )}
      </View>

      {/* Hairstyles Grid */}
      <FlatList
        data={HAIRSTYLES}
        renderItem={renderHairstyleItem}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Apply Button */}
      {selectedHairstyles.size > 0 && (
        <View style={styles.floatingButtonContainer}>
          <TouchableOpacity
            style={styles.applyButton}
            onPress={handleApplyHairstyles}
            activeOpacity={0.8}
          >
            <Text style={styles.applyButtonText}>
              Apply Hairstyles ({selectedHairstyles.size})
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Bottom Sheet */}
      <ApplyHairstylesBottomSheet
        ref={bottomSheetRef}
        selectedHairstyles={selectedHairstylesArray}
        userImages={userImages}
        onAddImage={handleAddImage}
        onRemoveImage={handleRemoveImage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  badge: {
    position: 'absolute',
    right: 20,
    backgroundColor: '#007AFF',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  gridContainer: {
    padding: 15,
    paddingBottom: 120,
  },
  gridItem: {
    width: ITEM_SIZE,
    aspectRatio: 0.85,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    margin: 5,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  gridItemSelected: {
    borderWidth: 3,
    borderColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOpacity: 0.3,
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#007AFF',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  checkmarkText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emojiContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 48,
  },
  hairstyleName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
    textAlign: 'center',
    marginTop: 4,
  },
  creditCost: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
  },
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
  applyButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  applyButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
