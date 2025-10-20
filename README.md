# Hairstyle AI

A React Native app built with Expo that allows users to transform their hairstyles using AI image editing.

## Features

- **Onboarding Screen**: Beautiful animated introduction with hairstyle stickers that spring into position
- **Hairstyle Selection**: 3-column grid with 18+ hairstyle options to choose from
- **Multi-Select**: Select multiple hairstyles to apply to your images
- **Image Upload**: Add multiple photos from your camera roll
- **Credits System**: See the exact credit cost before processing
- **AI Integration**: Ready to integrate with Replicate API for AI image transformation

## Tech Stack

- **Framework**: Expo SDK 54
- **Language**: TypeScript
- **Navigation**: Expo Router
- **Animations**: React Native Reanimated
- **UI Components**:
  - @gorhom/bottom-sheet for the preview modal
  - React Native Gesture Handler for touch interactions
  - Expo Image Picker for photo selection
  - Expo Haptics for tactile feedback

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo Go app on your phone (for testing)

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd hairstyle-ai
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional for Replicate API):
```bash
cp .env.example .env
# Edit .env and add your Replicate API token
```

## Running the App

Start the development server:
```bash
npm start
```

Then:
- Press `a` to open on Android emulator
- Press `i` to open on iOS simulator
- Scan the QR code with Expo Go app on your physical device

## Project Structure

```
hairstyle-ai/
├── app/                      # Expo Router screens
│   ├── _layout.tsx          # Root layout with navigation
│   ├── index.tsx            # Onboarding screen
│   └── main.tsx             # Main hairstyle selection screen
├── components/              # Reusable components
│   └── ApplyHairstylesBottomSheet.tsx
├── constants/               # Types and data
│   ├── types.ts            # TypeScript interfaces
│   └── hairstyles.ts       # Hairstyle data
├── utils/                   # Helper functions
│   └── replicateService.ts # Replicate API integration
└── assets/                  # Images and icons
```

## How It Works

1. **Onboarding**: Users are greeted with an animated splash screen showing various hairstyle options
2. **Selection**: On the main screen, users can browse and select multiple hairstyles from a 3-column grid
3. **Upload**: After selecting hairstyles, users click "Apply Hairstyles" to open a bottom sheet
4. **Preview**: The bottom sheet shows selected hairstyles and allows users to upload images
5. **Processing**: Users can see the credit cost and proceed to process their images with AI

## Integrating with Replicate

To enable AI image processing:

1. Sign up at [Replicate](https://replicate.com)
2. Get your API token from [API Tokens](https://replicate.com/account/api-tokens)
3. Add the token to your `.env` file
4. Choose an appropriate AI model for hairstyle transformation
5. Update the model version in `utils/replicateService.ts`

### Recommended Models

You can search for models on Replicate that support:
- Image-to-image transformation
- Style transfer
- Face editing
- Hair color/style modification

Update the `version` field in `replicateService.ts` with your chosen model.

## Customization

### Adding More Hairstyles

Edit `constants/hairstyles.ts`:

```typescript
{
  id: '19',
  name: 'Your Hairstyle',
  emoji: '💇',
  category: 'short',
  creditCost: 1
}
```

### Changing Colors

Edit the color values in the StyleSheet sections of each component:
- Primary color: `#007AFF`
- Background: `#F8F9FA`
- Text: `#1A1A1A`

### Adjusting Animation

Modify spring animation parameters in `app/index.tsx`:

```typescript
withSpring(targetValue, {
  damping: 10,    // Lower = more bounce
  stiffness: 100, // Higher = faster animation
})
```

## Credits System

The app calculates credits as:
```
Total Credits = (Sum of hairstyle credits) × Number of images
```

For example:
- 2 hairstyles (1 credit each) × 3 images = 6 credits
- 1 colored hairstyle (2 credits) × 2 images = 4 credits

## Known Limitations

- Replicate API integration requires implementation of image upload to public URL
- Images need to be accessible via HTTP/HTTPS for Replicate to process them
- Processing time depends on the chosen AI model and can take 10-60 seconds

## Future Enhancements

- [ ] User authentication
- [ ] Credit purchase system
- [ ] Save and share processed images
- [ ] History of transformations
- [ ] More hairstyle categories
- [ ] AR try-on preview
- [ ] Social sharing features

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
