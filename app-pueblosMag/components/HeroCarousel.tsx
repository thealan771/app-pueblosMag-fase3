import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import {
  Animated,
  Dimensions,
  Text,
  View,
} from 'react-native';

import {
  CARD_SPACING,
  CARD_WIDTH,
  pueblosMagicosStyles as styles,
} from '@/constants/pueblosMagicosStyles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SIDE_SPACER_WIDTH = (SCREEN_WIDTH - CARD_WIDTH) / 2;

// --- TIPOS ---
type CarouselItem = {
  id: string;
  title: string;
  image: string;
};

type SpacerItem = {
  id: string;
  spacer: true;
};

type CarouselDataItem = CarouselItem | SpacerItem;

// --- DATA ---
const DATA: CarouselItem[] = [
  {
    id: '1',
    title: 'Descubre Bacalar',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
  },
  {
    id: '2',
    title: 'Descubre Tulum',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600',
  },
  {
    id: '3',
    title: 'Descubre Cancún',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
  },
];

const DATA_WITH_SPACERS: CarouselDataItem[] = [
  { id: 'left-spacer', spacer: true },
  ...DATA,
  { id: 'right-spacer', spacer: true },
];

// --- TYPE GUARD ---
const isSpacer = (item: CarouselDataItem): item is SpacerItem =>
  'spacer' in item;

export default function HeroCarousel() {
  const scrollX = new Animated.Value(0);

  return (
    <View style={styles.heroSection}>
      <Text style={styles.sectionTitleCentered}>Descubre Quintana Roo</Text>

      <Animated.FlatList
        data={DATA_WITH_SPACERS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + CARD_SPACING}
        contentContainerStyle={{ alignItems: 'center' }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        renderItem={({ item, index }) => {
          if (isSpacer(item)) {
            return <View style={{ width: SIDE_SPACER_WIDTH }} />;
          }

          const inputRange = [
            (index - 2) * (CARD_WIDTH + CARD_SPACING),
            (index - 1) * (CARD_WIDTH + CARD_SPACING),
            index * (CARD_WIDTH + CARD_SPACING),
          ];

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.88, 1, 0.88],
            extrapolate: 'clamp',
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.6, 1, 0.6],
            extrapolate: 'clamp',
          });

          const translateY = scrollX.interpolate({
            inputRange,
            outputRange: [18, 0, 18],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              style={[
                styles.carouselItem,
                {
                  marginRight: CARD_SPACING,
                  transform: [{ scale }, { translateY }],
                  opacity,
                },
              ]}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.carouselImage}
                contentFit="cover"
              />

              <View style={styles.carouselMenuOverlay}>
                <Ionicons name="menu" size={20} color="#FFF" />
              </View>

              <View style={styles.carouselBottomOverlay}>
                <Text style={styles.carouselBottomText}>
                  {item.title}
                </Text>
              </View>
            </Animated.View>
          );
        }}
      />
    </View>
  );
}
