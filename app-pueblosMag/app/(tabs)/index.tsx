import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react'; // <-- Hook para el botón de Ver más
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import HeroCarousel from '@/components/HeroCarousel';
import {
  PueblosMagicosColors as colors,
  pueblosMagicosStyles as styles,
  SPACING,
} from '@/constants/pueblosMagicosStyles';

// Categorías del filtro (Pueblos Mágicos usa imagen local)
const CATEGORIAS_FILTRO = [
  { id: '1', label: 'Deporte', icon: 'sports-soccer', active: false },
  {
    id: '2',
    label: 'Pueblos Mágicos',
    icon: 'location-city',
    image: require('@/assets/images/Pueblo_Magico.jpeg'),
    active: true,
  },
  { id: '3', label: 'Cultura', icon: 'auto-awesome', active: false },
  { id: '4', label: 'Gastronomía', icon: 'restaurant', active: false },
];

// Recomendados para ti 
const RECOMENDADOS = [
  { id: '1', title: 'Bernal', subtitle: 'Querétaro', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500' },
  { id: '2', title: 'Valle de Bravo', subtitle: 'Estado de México', image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=500' },
  { id: '3', title: 'Real de Catorce', subtitle: 'San Luis Potosí', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500' },
];

// Los más populares 
const MAS_POPULARES = [
  { id: '1', title: 'Taxco', subtitle: 'Popotla, Guerrero', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300' },
  { id: '2', title: 'Palenque', subtitle: 'Chiapas', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300' },
  { id: '3', title: 'Comala', subtitle: 'Aguascalientes', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=300' },
  { id: '4', title: 'Orizaba', subtitle: 'Veracruz', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300' },
  { id: '5', title: 'Metepec', subtitle: 'Estado de México', image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=300' },
  { id: '6', title: 'Izamal', subtitle: 'Yucatán', image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=300' },
];

// Explorar por estados (LOS 32 ESTADOS)
const ESTADOS = [
  // --- TUS IMÁGENES LOCALES (Michoacán corregido sin acento en el require) ---
  { id: '1', title: 'Aguascalientes', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Aguascalientes.jpeg') },
  { id: '2', title: 'Michoacán', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Michoacan.jpeg') },
  { id: '3', title: 'Chihuahua', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Chihuahua.jpeg') },
  { id: '4', title: 'Tabasco', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Tabasco.jpeg') },
  { id: '5', title: 'Querétaro', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Queretaro.jpeg') },
  { id: '6', title: 'Yucatán', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Yucatan.jpeg') },
  { id: '7', title: 'Estado de México', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Estado_Mexico.jpeg') },
  { id: '8', title: 'Guanajuato', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Guanajuato.png') },
  { id: '9', title: 'Durango', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Durango_ciudad.png') },
  { id: '10', title: 'Oaxaca', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Oaxaca.png') },
  { id: '11', title: 'Campeche', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Campeche.png') },
  { id: '12', title: 'Hidalgo', subtitle: 'Pueblo Mágico', image: require('@/assets/images/Hidalgo.png') },
  { id: '13', title: 'San Luis Potosí', subtitle: 'Pueblo Mágico', image: require('@/assets/images/San-Luis-Potosí.png') },
  
  // --- LOS NUEVOS (Con enlace de internet temporal para que no marque error) ---
  { id: '14', title: 'Baja California', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1570737463056-11c52b49c719?w=300' },
  { id: '15', title: 'Baja California Sur', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1542317148-8b4bdccb33ea?w=300' },
  { id: '16', title: 'Chiapas', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300' },
  { id: '17', title: 'Ciudad de México', subtitle: 'Barrio Mágico', uri: 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?w=300' },
  { id: '18', title: 'Coahuila', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1589312380549-b3a6d47b1928?w=300' },
  { id: '19', title: 'Colima', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=300' },
  { id: '20', title: 'Guerrero', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300' },
  { id: '21', title: 'Jalisco', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1565026045952-47d0dfbf7d56?w=300' },
  { id: '22', title: 'Morelos', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=300' },
  { id: '23', title: 'Nayarit', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1596434458316-db51da8bd18c?w=300' },
  { id: '24', title: 'Nuevo León', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1592534571999-7034c4f34691?w=300' },
  { id: '25', title: 'Puebla', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1584732646452-16625893d56b?w=300' },
  { id: '26', title: 'Quintana Roo', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=300' },
  { id: '27', title: 'Sinaloa', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1585434520790-2ee2a48704ce?w=300' },
  { id: '28', title: 'Sonora', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1595844730298-b960fad97116?w=300' },
  { id: '29', title: 'Tamaulipas', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1600862590234-a82f3c788226?w=300' },
  { id: '30', title: 'Tlaxcala', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1580536297066-e3d1ba8e5550?w=300' },
  { id: '31', title: 'Veracruz', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300' },
  { id: '32', title: 'Zacatecas', subtitle: 'Pueblo Mágico', uri: 'https://images.unsplash.com/photo-1580536297066-e3d1ba8e5550?w=300' },
];

export default function PueblosMagicosScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter(); 

  // --- ESTADO PARA CONTROLAR EL BOTÓN "VER MÁS" ---
  const [mostrarTodos, setMostrarTodos] = useState(false);
  
  // Condición: mostramos todos los 32, o solo los primeros 8
  const estadosAMostrar = mostrarTodos ? ESTADOS : ESTADOS.slice(0, 8);

  const bottomNavHeight = 56;
  const scrollPaddingBottom = bottomNavHeight + insets.bottom + 12;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: scrollPaddingBottom }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header: avatar izquierda, Ubicación centrada, notificaciones derecha */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Image
                source={{ uri: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user' }}
                style={{ width: 44, height: 44, borderRadius: 22 }}
              />
            </View>
          </View>
          <View style={styles.headerCenter}>
            <View style={styles.profileText}>
              <Text style={styles.locationLabel}>Ubicación</Text>
              <Text style={styles.locationValue}>Cancún, Q.R.</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIconButton} activeOpacity={0.7}>
              <Ionicons name="notifications-outline" size={24} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Barra de búsqueda */}
        <View style={styles.searchBarContainer}>
          <TouchableOpacity style={styles.searchBar} activeOpacity={0.8}>
            <Text style={styles.searchPlaceholder}>Buscar un lugar</Text>
            <Ionicons name="search" size={22} color={colors.textSecondary} style={styles.searchIcon} />
          </TouchableOpacity>
        </View>

        {/* Categorías */}
        <View style={styles.categoriesSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            <View style={styles.categoriesRow}>
              {CATEGORIAS_FILTRO.map((cat) => (
                <TouchableOpacity key={cat.id} style={styles.categoryChip} activeOpacity={0.7}>
                  <View style={styles.categoryChipIcon}>
                    {'image' in cat && cat.image ? (
                      <Image
                        source={cat.image}
                        style={{ width: 56, height: 56, borderRadius: 28 }}
                        contentFit="cover"
                      />
                    ) : (
                      <MaterialIcons
                        name={cat.icon as 'sports-soccer' | 'location-city' | 'auto-awesome' | 'restaurant'}
                        size={26}
                        color={colors.textSecondary}
                      />
                    )}
                  </View>
                  <Text style={cat.active ? styles.categoryChipLabelActive : styles.categoryChipLabel}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Carrusel hero */}
        <HeroCarousel />

        {/* Recomendados para ti */}
        <Text style={styles.sectionTitleFaded}>Recomendados para ti</Text>
        <View style={styles.recommendedSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recommendedScroll}>
            <View style={styles.recommendedRow}>
              {RECOMENDADOS.map((item) => (
                <TouchableOpacity key={item.id} style={styles.recommendedCard} activeOpacity={0.9}>
                  <Image source={{ uri: item.image }} style={styles.recommendedImage} contentFit="cover" contentPosition={{ left: '50%', top: '50%' }} />
                  <View style={styles.recommendedOverlay}>
                    <Text style={styles.recommendedTitle}>{item.title}</Text>
                    <Text style={styles.recommendedSubtitle}>{item.subtitle}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Los más populares */}
        <Text style={styles.sectionTitleFaded}>Los más populares</Text>
        <View style={[styles.gridSection, styles.grid]}>
          {MAS_POPULARES.map((item) => (
            <TouchableOpacity key={item.id} style={styles.gridCard} activeOpacity={0.9}>
              <Image source={{ uri: item.image }} style={styles.gridCardImage} contentFit="cover" />
              <View style={styles.gridCardContent}>
                <Text style={styles.gridCardTitle}>{item.title}</Text>
                <Text style={styles.gridCardSubtitle}>{item.subtitle}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Explorar por estados */}
        <Text style={styles.sectionTitle}>Explorar por estados</Text>
        <View style={[styles.stateCategoriesSection, styles.stateCategoriesGrid]}>
          
          {/* AQUÍ MAPEA SOLO LOS ESTADOS QUE ESTÁN ACTIVOS (8 o 32) */}
          {estadosAMostrar.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.stateCategoryCard}
              activeOpacity={0.85}
              onPress={() => router.push(`/estado/${item.title}` as any)}
            >
              <Image
                source={item.image ? item.image : { uri: item.uri }}
                style={styles.stateCategoryCardImage}
                contentFit="cover"
                contentPosition={{ left: '50%', top: '50%' }}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* --- BOTÓN VER MÁS / VER MENOS --- */}
        <TouchableOpacity 
          style={{
            alignSelf: 'center',
            paddingVertical: 12,
            paddingHorizontal: 24,
            marginTop: 10,
            marginBottom: 20,
            backgroundColor: '#f0f0f0',
            borderRadius: 20,
          }}
          activeOpacity={0.7}
          onPress={() => setMostrarTodos(!mostrarTodos)}
        >
          <Text style={{ color: '#333', fontWeight: '600', fontSize: 14 }}>
            {mostrarTodos ? 'Ver menos' : 'Ver todos los estados'}
          </Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Barra de navegación fija abajo */}
      <View style={[styles.bottomNavBar, { paddingBottom: Math.min(insets.bottom, 8), paddingTop: 0 }]}>
        <TouchableOpacity style={styles.bottomNavButton}>
          <Ionicons name="home" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomNavButton}>
          <Ionicons name="play-circle-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomNavButton}>
          <Ionicons name="compass-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomNavButton}>
          <Ionicons name="person-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}