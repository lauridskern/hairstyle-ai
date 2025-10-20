import React, {
  forwardRef,
  useMemo,
  useState,
  useImperativeHandle,
  useCallback,
} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import BottomSheet, { BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { Hairstyle, UserImage } from '../constants/types';

interface ApplyHairstylesBottomSheetProps {
  selectedHairstyles: Hairstyle[];
  userImages: UserImage[];
  onAddImage: (image: UserImage) => void;
  onRemoveImage: (imageId: string) => void;
}

const ApplyHairstylesBottomSheet = forwardRef<
  BottomSheet,
  ApplyHairstylesBottomSheetProps
>(({ selectedHairstyles, userImages, onAddImage, onRemoveImage }, ref) => {
  const bottomSheetRef = React.useRef<BottomSheet>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useImperativeHandle(ref, () => bottomSheetRef.current as BottomSheet);

  const snapPoints = useMemo(() => ['85%'], []);

  const totalCredits = useMemo(() => {
    const hairstyleCost = selectedHairstyles.reduce(
      (sum, hairstyle) => sum + hairstyle.creditCost,
      0
    );
    return hairstyleCost * Math.max(userImages.length, 1);
  }, [selectedHairstyles, userImages]);

  const pickImage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      Alert.alert(
        'Permission Required',
        'Permission to access camera roll is required!'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      const newImage: UserImage = {
        id: Date.now().toString(),
        uri: result.assets[0].uri,
        timestamp: Date.now(),
      };
      onAddImage(newImage);
    }
  };

  const handleRemoveImage = (imageId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onRemoveImage(imageId);
  };

  const handleContinue = async () => {
    if (userImages.length === 0) {
      Alert.alert('No Images', 'Please add at least one image to continue.');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsProcessing(true);

    // Simulate API call to Replicate
    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        'Success!',
        `Your ${userImages.length} image(s) will be processed with ${selectedHairstyles.length} hairstyle(s). Total: ${totalCredits} credits.`,
        [
          {
            text: 'OK',
            onPress: () => bottomSheetRef.current?.close(),
          },
        ]
      );
    }, 2000);
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.bottomSheetBackground}
      handleIndicatorStyle={styles.indicator}
    >
      <View style={styles.contentContainer}>
        <Text style={styles.title}>Apply Hairstyles</Text>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Selected Hairstyles */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Selected Hairstyles</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.hairstylesContainer}
            >
              {selectedHairstyles.map((hairstyle) => (
                <View key={hairstyle.id} style={styles.hairstyleChip}>
                  <Text style={styles.hairstyleEmoji}>{hairstyle.emoji}</Text>
                  <Text style={styles.hairstyleChipText}>
                    {hairstyle.name}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* User Images */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Images</Text>
            <View style={styles.imagesGrid}>
              {/* Add Image Button */}
              <TouchableOpacity
                style={styles.addImageButton}
                onPress={pickImage}
                activeOpacity={0.7}
              >
                <Text style={styles.addImageIcon}>+</Text>
                <Text style={styles.addImageText}>Add Image</Text>
              </TouchableOpacity>

              {/* User Images */}
              {userImages.map((image) => (
                <View key={image.id} style={styles.imageContainer}>
                  <Image source={{ uri: image.uri }} style={styles.image} />
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemoveImage(image.id)}
                  >
                    <Text style={styles.removeButtonText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

          {/* Credits Info */}
          <View style={styles.creditsSection}>
            <View style={styles.creditsRow}>
              <Text style={styles.creditsLabel}>
                {selectedHairstyles.length} hairstyle(s) ×{' '}
                {Math.max(userImages.length, 1)} image(s)
              </Text>
              <Text style={styles.creditsValue}>{totalCredits} credits</Text>
            </View>
            <Text style={styles.creditsNote}>
              {userImages.length === 0
                ? 'Add images to see accurate credit cost'
                : 'Credits will be deducted after processing'}
            </Text>
          </View>
        </ScrollView>

        {/* Continue Button */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.continueButton,
              (userImages.length === 0 || isProcessing) &&
                styles.continueButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={userImages.length === 0 || isProcessing}
            activeOpacity={0.8}
          >
            {isProcessing ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.continueButtonText}>
                Continue ({totalCredits} credits)
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </BottomSheet>
  );
});

ApplyHairstylesBottomSheet.displayName = 'ApplyHairstylesBottomSheet';

export default ApplyHairstylesBottomSheet;

const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  indicator: {
    backgroundColor: '#D1D5DB',
    width: 40,
    height: 4,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 20,
    textAlign: 'center',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  hairstylesContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  hairstyleChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 6,
  },
  hairstyleEmoji: {
    fontSize: 20,
  },
  hairstyleChipText: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  imagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  addImageButton: {
    width: 100,
    height: 100,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  addImageIcon: {
    fontSize: 32,
    color: '#9CA3AF',
    fontWeight: '300',
  },
  addImageText: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 4,
    fontWeight: '500',
  },
  imageContainer: {
    width: 100,
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  removeButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#EF4444',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    lineHeight: 20,
  },
  creditsSection: {
    backgroundColor: '#F3F4F6',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  creditsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  creditsLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  creditsValue: {
    fontSize: 20,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  creditsNote: {
    fontSize: 12,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
  footer: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  continueButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
