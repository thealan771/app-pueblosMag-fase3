/**
 * Estilos del módulo Pueblos Mágicos
 */

import { Dimensions, Platform, StyleSheet } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const PueblosMagicosColors = {
  background: '#FFFFFF',
  textPrimary: '#11181C',
  textSecondary: '#687076',
  textLight: '#9BA1A6',
  searchBarBg: '#F0F0F0',
  categoryActiveUnderline: '#11181C',
  categoryInactiveText: '#687076',
  stateCards: {
    aguascalientes: '#E8A75C',
    michoacan: '#C45C3E',
    chihuahua: '#B8D4A8',
    tabasco: '#5DADE2',
    queretaro: '#3498DB',
    yucatan: '#48C9B0',
    estadoMexico: '#C4A35A',
  },
} as const;

const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;

export const CARD_WIDTH = SCREEN_WIDTH * 0.65;
export const CARD_SPACING = SPACING.md;

export const pueblosMagicosStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PueblosMagicosColors.background,
  },
  scrollContent: {
    paddingBottom: 32,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  headerLeft: {
    width: 44,
    alignItems: 'flex-start',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
  },
  headerRight: {
    width: 44,
    alignItems: 'flex-end',
  },
  profileText: {
    gap: 2,
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: PueblosMagicosColors.searchBarBg,
  },
  locationLabel: {
    fontSize: 12,
    color: PueblosMagicosColors.textSecondary,
  },
  locationValue: {
    fontSize: 16,
    fontWeight: '700',
    color: PueblosMagicosColors.textPrimary,
  },
  headerIconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  searchBarContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: PueblosMagicosColors.searchBarBg,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    minHeight: 48,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
      },
      android: { elevation: 2 },
    }),
  },
  searchPlaceholder: {
    fontSize: 15,
    color: PueblosMagicosColors.textSecondary,
  },
  searchIcon: { opacity: 0.7 },

  categoriesSection: {
    paddingVertical: SPACING.md,
  },
  categoriesScroll: {
    paddingHorizontal: SPACING.lg,
  },
  categoriesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    paddingRight: SPACING.xxl,
  },
  categoryChip: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 64,
  },
  categoryChipIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: PueblosMagicosColors.searchBarBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },
  categoryChipLabel: {
    fontSize: 12,
    color: PueblosMagicosColors.categoryInactiveText,
    textAlign: 'center',
  },
  categoryChipLabelActive: {
    fontSize: 12,
    fontWeight: '600',
    color: PueblosMagicosColors.textPrimary,
    textAlign: 'center',
    borderBottomWidth: 3,
    borderBottomColor: PueblosMagicosColors.categoryActiveUnderline,
    paddingBottom: 2,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: PueblosMagicosColors.textPrimary,
    marginTop: SPACING.xl,
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.lg,
    textAlign: 'left',
  },
  sectionTitleCentered: {
    fontSize: 18,
    fontWeight: '700',
    color: PueblosMagicosColors.textPrimary,
    marginTop: SPACING.xl,
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.lg,
    textAlign: 'center',
  },
  sectionTitleFaded: {
    fontSize: 15,
    fontWeight: '600',
    color: PueblosMagicosColors.textLight,
    marginTop: SPACING.xl,
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },

  heroSection: {
    marginBottom: SPACING.md,
  },
  carouselItem: {
    width: CARD_WIDTH,
    height: SCREEN_HEIGHT * 0.55,
    marginRight: CARD_SPACING,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    backgroundColor: PueblosMagicosColors.searchBarBg,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.18,
        shadowRadius: 12,
      },
      android: { elevation: 8 },
    }),
  },
  carouselImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  carouselMenuOverlay: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(125, 138, 154, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  carouselBottomOverlay: {
    position: 'absolute',
    bottom: SPACING.lg,
    left: SPACING.lg,
    right: SPACING.lg,
    backgroundColor: '#000000',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carouselBottomText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  bottomNavBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: 56,
    paddingHorizontal: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderTopRightRadius: BORDER_RADIUS.lg,
    backgroundColor: PueblosMagicosColors.background,
  },
  bottomNavButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xs,
  },

  recommendedSection: {
    marginBottom: SPACING.xl,
  },
  recommendedScroll: {
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.xxl,
  },
  recommendedRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  recommendedCard: {
    width: SCREEN_WIDTH * 0.68,
    height: 450,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    backgroundColor: PueblosMagicosColors.searchBarBg,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
      },
      android: { elevation: 6 },
    }),
  },
  recommendedImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  recommendedOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderBottomLeftRadius: BORDER_RADIUS.xl,
    borderBottomRightRadius: BORDER_RADIUS.xl,
  },
  recommendedTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  recommendedSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
  },

  gridSection: {
    marginBottom: SPACING.xl,
  },
  grid: {
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  gridCard: {
    width: (SCREEN_WIDTH - SPACING.lg * 2 - SPACING.md) / 2,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    backgroundColor: PueblosMagicosColors.searchBarBg,
  },
  gridCardImage: {
    width: '100%',
    height: 120,
    borderRadius: BORDER_RADIUS.lg,
  },
  gridCardContent: {
    padding: SPACING.sm,
  },
  gridCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: PueblosMagicosColors.textPrimary,
  },
  gridCardSubtitle: {
    fontSize: 12,
    color: PueblosMagicosColors.textSecondary,
    marginTop: 2,
  },

  stateCategoriesSection: {
    marginBottom: SPACING.xxl,
  },
  stateCategoriesGrid: {
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  stateCategoryCard: {
    width: (SCREEN_WIDTH - SPACING.lg * 2 - SPACING.md) / 2,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    minHeight: 130,
    justifyContent: 'space-between',
  },
  stateCategoryCardImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  stateCategoryCardOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  stateCategoryCardContent: {
    position: 'relative',
    zIndex: 1,
    padding: SPACING.lg,
    flex: 1,
    justifyContent: 'space-between',
  },
  stateCategoryCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  stateCategoryCardSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.95)',
    marginTop: 2,
  },
});

export { BORDER_RADIUS, SPACING };

