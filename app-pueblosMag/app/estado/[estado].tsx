import { Ionicons } from '@expo/vector-icons';
import { Image, ImageBackground } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

// =====================================================================
// 🟢 BASE DE DATOS: 32 ESTADOS Y SUS PUEBLOS MÁGICOS
// =====================================================================

const DATOS_ESTADOS: Record<string, any> = {
  Aguascalientes: {
    heroImage: require('@/assets/images/estampillas/aguascalientes.png'),
    heroDescription: 'Famoso por su Feria de San Marcos y sus hermosos atardeceres. Sus pueblos mágicos te invitan a descubrir haciendas antiguas, presas impresionantes y una rica tradición guayabera.',
    pueblos: [
      { id: '1', name: 'Calvillo', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Real de Asientos', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'San José de Gracia', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  Michoacán: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1565026045952-47d0dfbf7d56?w=800' },
    heroDescription: 'El alma de México. Un estado donde la tradición del Día de Muertos, la arquitectura colonial y los paisajes lacustres crean escenarios verdaderamente mágicos e inolvidables.',
    pueblos: [
      { id: '1', name: 'Pátzcuaro', image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=500' },
      { id: '2', name: 'Tzintzuntzan', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500' },
      { id: '3', name: 'Santa Clara del Cobre', image: 'https://images.unsplash.com/photo-1584732646452-16625893d56b?w=500' },
      { id: '4', name: 'Tlalpujahua', image: 'https://images.unsplash.com/photo-1580536297066-e3d1ba8e5550?w=500' },
    ]
  },
  Chihuahua: {
    heroImage: require('@/assets/images/estampillas/chihuahua.png'),
    heroDescription: 'El estado más grande del país te sorprenderá con la majestuosidad de las Barrancas del Cobre, su cultura rarámuri y la historia revolucionaria en cada rincón.',
    pueblos: [
      { id: '1', name: 'Creel', image: 'https://images.unsplash.com/photo-1595844730298-b960fad97116?w=500' },
      { id: '2', name: 'Batopilas', image: 'https://images.unsplash.com/photo-1589312380549-b3a6d47b1928?w=500' },
      { id: '3', name: 'Casas Grandes', image: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=500' },
    ]
  },
  Tabasco: {
    heroImage: require('@/assets/images/estampillas/tabasco.png'),
    heroDescription: 'Tabasco es el estado con más ríos en el país y la vida de sus pueblos se da en torno a ellos. Es la cuna de la cultura olmeca y rica en biodiversidad y cacao.',
    pueblos: [
      { id: '1', name: 'Tapijulapa', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '2', name: 'Frontera', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '3', name: 'Teapa', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  Querétaro: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800' },
    heroDescription: 'Cuna de la Independencia y hogar de la Sierra Gorda. Sus pueblos mágicos te llevan por rutas de queso y vino, misiones franciscanas y monolitos gigantes.',
    pueblos: [
      { id: '1', name: 'Bernal', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Tequisquiapan', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Jalpan de Serra', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Cadereyta', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  Yucatán: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800' },
    heroDescription: 'Tierra del Mayab, donde el misticismo de los cenotes, las zonas arqueológicas y la inigualable gastronomía se fusionan en pintorescos pueblos llenos de luz.',
    pueblos: [
      { id: '1', name: 'Izamal', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Valladolid', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Maní', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Sisal', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  'Estado de México': {
    heroImage: require('@/assets/images/estampillas/mex.png'),
    heroDescription: 'Rodeando la capital, este estado resguarda maravillas naturales, lagos impresionantes, santuarios de mariposas monarca y una alfarería reconocida mundialmente.',
    pueblos: [
      { id: '1', name: 'Valle de Bravo', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Metepec', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Tepotzotlán', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Malinalco', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  Guanajuato: {
    heroImage: require('@/assets/images/estampillas/guanajuato.png'),
    heroDescription: 'Escenario de la historia minera de México. Sus calles empedradas, túneles misteriosos y fachadas de colores son el orgullo del Bajío.',
    pueblos: [
      { id: '1', name: 'Dolores Hidalgo', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Mineral de Pozos', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Jalpa de Cánovas', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Salvatierra', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  Durango: {
    heroImage: require('@/assets/images/estampillas/durango.png'),
    heroDescription: 'Conocido como la tierra del cine y los alacranes. Un lugar lleno de historia, arquitectura virreinal, paisajes montañosos espectaculares y cascadas escondidas.',
    pueblos: [
      { id: '1', name: 'Mapimí', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Nombre de Dios', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
    ]
  },
  Oaxaca: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800' },
    heroDescription: 'Un universo de culturas vibrantes, texturas, mezcal y gastronomía excepcional. Desde la sierra norte hasta sus playas del Pacífico, la magia aquí es interminable.',
    pueblos: [
      { id: '1', name: 'Mazunte', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Mitla', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Capulálpam', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Huautla de Jiménez', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  Campeche: {
    heroImage: require('@/assets/images/estampillas/campeche.png'),
    heroDescription: 'Un tesoro pirata en la península. Sus coloridos pueblos ribereños te invitan a navegar entre delfines, arquitectura caribeña y deliciosa gastronomía marina.',
    pueblos: [
      { id: '1', name: 'Palizada', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Isla Aguada', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
    ]
  },
  Hidalgo: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800' },
    heroDescription: 'Aquí nació el programa de Pueblos Mágicos. Sus montañas boscosas esconden prismas basálticos, herencia minera inglesa y los famosos pastes.',
    pueblos: [
      { id: '1', name: 'Huasca de Ocampo', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Real del Monte', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Mineral del Chico', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Huichapan', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  'San Luis Potosí': {
    heroImage: { uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800' },
    heroDescription: 'Contrastes impresionantes entre el desierto misterioso del Altiplano y las cascadas esmeralda, ríos y selva de la fascinante Huasteca Potosina.',
    pueblos: [
      { id: '1', name: 'Real de Catorce', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Xilitla', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Aquismón', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  'Baja California': {
    heroImage: require('@/assets/images/estampillas/baja_california.png'),
    heroDescription: 'La puerta norte de México. Sus valles producen los mejores vinos del país, rodeados de paisajes rocosos y una cultura fronteriza vibrante.',
    pueblos: [
      { id: '1', name: 'Tecate', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
    ]
  },
  'Baja California Sur': {
    heroImage: require('@/assets/images/estampillas/baja_california_s.png'),
    heroDescription: 'Donde el desierto se encuentra con el Mar de Cortés. Oasis escondidos, misiones jesuitas y el santuario de la ballena gris.',
    pueblos: [
      { id: '1', name: 'Loreto', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Todos Santos', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Santa Rosalía', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  Chiapas: {
    heroImage: require('@/assets/images/estampillas/chiapas.png'),
    heroDescription: 'El latido verde de México. Selvas profundas, majestuosas cascadas, marimba y comunidades indígenas que conservan viva la grandeza maya.',
    pueblos: [
      { id: '1', name: 'San Cristóbal de las Casas', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Chiapa de Corzo', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Comitán', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Palenque', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  'Ciudad de México': {
    heroImage: require('@/assets/images/estampillas/cdmx.png'),
    heroDescription: 'Aunque no tiene "Pueblos Mágicos", la enorme capital cuenta con Barrios Mágicos que conservan canales prehispánicos, callejones coloniales y tradiciones vivas.',
    pueblos: [
      { id: '1', name: 'Xochimilco (Barrio)', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
    ]
  },
  Coahuila: {
    heroImage: require('@/assets/images/estampillas/coahuila.png'),
    heroDescription: 'Un viaje en el tiempo a través del desierto. Sorpréndete con sus oasis de aguas cristalinas, viñedos antiquísimos y zonas de fósiles de dinosaurios.',
    pueblos: [
      { id: '1', name: 'Cuatro Ciénegas', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Parras de la Fuente', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Arteaga', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  Colima: {
    heroImage: require('@/assets/images/estampillas/colima.png'),
    heroDescription: 'Pequeño en territorio pero gigante en encanto. Custodiado por el Volcán de Fuego, ofrece haciendas cafetaleras, portales blancos y deliciosa gastronomía.',
    pueblos: [
      { id: '1', name: 'Comala', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
    ]
  },
  Guerrero: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800' },
    heroDescription: 'Más allá de sus playas doradas, este estado montañoso resguarda impresionantes laberintos de calles empedradas y una brillante artesanía en plata.',
    pueblos: [
      { id: '1', name: 'Taxco', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Zihuatanejo', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Ixcateopan', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  Jalisco: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1565026045952-47d0dfbf7d56?w=800' },
    heroDescription: 'El símbolo de la mexicanidad. Cuna del mariachi, la charrería y el tequila. Sus pueblos varían desde espesos bosques alpinos hasta llanuras agaveras.',
    pueblos: [
      { id: '1', name: 'Tequila', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Mazamitla', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Tapalpa', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Ajijic', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  Morelos: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800' },
    heroDescription: 'El estado de la eterna primavera. Hogar de cerros místicos, ex conventos del siglo XVI, coloridas danzas de chinelos y vibrante energía espiritual.',
    pueblos: [
      { id: '1', name: 'Tepoztlán', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Tlayacapan', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
    ]
  },
  Nayarit: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1596434458316-db51da8bd18c?w=800' },
    heroDescription: 'Un paraíso escondido entre la selva y el Océano Pacífico. Pueblos con vibra bohemia y surfera, y cunas místicas de la cultura mexica.',
    pueblos: [
      { id: '1', name: 'Sayulita', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Mexcaltitán', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Compostela', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  'Nuevo León': {
    heroImage: { uri: 'https://images.unsplash.com/photo-1592534571999-7034c4f34691?w=800' },
    heroDescription: 'Donde la industria moderna convive con majestuosas montañas y cañones. Sus pueblos ofrecen turismo de aventura extrema, panadería tradicional y cascadas.',
    pueblos: [
      { id: '1', name: 'Santiago', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Linares', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Bustamante', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  Puebla: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1584732646452-16625893d56b?w=800' },
    heroDescription: 'Un estado con una de las gastronomías más ricas del país, custodiado por volcanes. Aquí encontrarás esferas navideñas, relojes florales y zonas arqueológicas.',
    pueblos: [
      { id: '1', name: 'Cuetzalan', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Cholula', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Zacatlán', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Chignahuapan', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  'Quintana Roo': {
    heroImage: { uri: 'https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=800' },
    heroDescription: 'El tesoro del Caribe. Sus pueblos mágicos te maravillan con la laguna de los siete colores, ruinas mayas frente al mar y santuarios de vida marina.',
    pueblos: [
      { id: '1', name: 'Bacalar', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Tulum', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Isla Mujeres', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  Sinaloa: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1585434520790-2ee2a48704ce?w=800' },
    heroDescription: 'Tierra de atardeceres espectaculares y mariscos inigualables. Sus pueblos combinan herencia minera, misiones jesuitas y el paso del famoso tren Chepe.',
    pueblos: [
      { id: '1', name: 'El Fuerte', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Cosalá', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Rosario', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  Sonora: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1595844730298-b960fad97116?w=800' },
    heroDescription: 'El místico desierto de Sonora te abraza con misiones coloniales, playas donde el desierto toca el mar, y la legendaria cultura del norte.',
    pueblos: [
      { id: '1', name: 'Álamos', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Magdalena de Kino', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'San Carlos', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  Tamaulipas: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1600862590234-a82f3c788226?w=800' },
    heroDescription: 'Frontera, desierto y costa. Sus pueblos guardan fachadas de piedra caliza, una rica herencia histórica y la majestuosidad de la Reserva de la Biosfera El Cielo.',
    pueblos: [
      { id: '1', name: 'Tula', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Mier', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
    ]
  },
  Tlaxcala: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1580536297066-e3d1ba8e5550?w=800' },
    heroDescription: 'El estado más pequeño pero con un corazón gigante. Famoso por sus tapetes de aserrín, su historia antigua y el santuario de las luciérnagas.',
    pueblos: [
      { id: '1', name: 'Huamantla', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Tlaxco', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Ixtenco', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    ]
  },
  Veracruz: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800' },
    heroDescription: 'Aroma a café, vainilla y mar. Sus mágicos rincones ofrecen cascadas espectaculares, ceremonias de voladores y una arquitectura neoclásica vibrante.',
    pueblos: [
      { id: '1', name: 'Orizaba', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Coatepec', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Papantla', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Xico', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
  Zacatecas: {
    heroImage: { uri: 'https://images.unsplash.com/photo-1580536297066-e3d1ba8e5550?w=800' },
    heroDescription: 'Joya colonial de cantera rosa. Sus pueblos en el semidesierto te relatan épocas de opulencia minera, revolución y tradicionales callejoneadas.',
    pueblos: [
      { id: '1', name: 'Jerez', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
      { id: '2', name: 'Sombrerete', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' },
      { id: '3', name: 'Nochistlán', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
      { id: '4', name: 'Pinos', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    ]
  },
}

// =====================================================================
// EL RESTO DEL CÓDIGO FUNCIONA AUTOMÁTICAMENTE (NO NECESITAS MOVERLE)
// =====================================================================

export default function EstadoDetalleScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const { estado } = useLocalSearchParams(); 
  const estadoNombre = Array.isArray(estado) ? estado[0] : estado;

  const data = DATOS_ESTADOS[estadoNombre] || {
    heroImage: { uri: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800' },
    heroDescription: `Cargando información de ${estadoNombre}...`,
    pueblos: []
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* --- SECCIÓN HERO --- */}
        <View style={styles.heroContainer}>
          <ImageBackground
            source={data.heroImage} 
            style={styles.heroImage} 
            contentFit="cover" 
          >

            {/* 👉 PUNTO CLAVE 2: REEMPLAZAMOS EL VIEW POR LINEARGRADIENT PARA EL DESVANECIDO SUAVE */}
            <LinearGradient
              // Colores: de totalmente transparente a blanco sólido (que coincide con el fondo)
              colors={['rgba(247, 247, 247, 0)', 'rgba(247, 247, 247, 1)']} 
              style={styles.heroFadeOverlay} 
            />

          </ImageBackground>

          <TouchableOpacity 
            style={[styles.backButton, { top: Math.max(insets.top, 20) + 10 }]} 
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        {/* --- DESCRIPCIÓN --- */}
        <View style={styles.contentContainer}>
          <Text style={styles.description}>{data.heroDescription}</Text>
        </View>

        {/* --- LISTA DE PUEBLOS MÁGICOS --- */}
        <View style={styles.pueblosContainer}>
          {data.pueblos.map((pueblo: any) => (
            <TouchableOpacity key={pueblo.id} style={styles.puebloCard} activeOpacity={0.8}>
              <Image 
                source={{ uri: pueblo.image }} 
                style={styles.puebloCardImage} 
                contentFit="cover" 
              />
              <View style={styles.puebloCardOverlay}>
                <Text style={styles.puebloCardName}>{pueblo.name}</Text>
                <View style={styles.arrowButton}>
                  <Ionicons name="chevron-forward" size={18} color="#FFF" />
                </View>
              </View>
            </TouchableOpacity>
          ))}
          {data.pueblos.length === 0 && (
            <Text style={styles.noPueblosText}>Próximamente agregaremos los pueblos mágicos de este estado.</Text>
          )}
        </View>

      </ScrollView>
    </View>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7', 
  },
  heroContainer: {
    width: '100%',
    height: 420, 
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 80,
  },
  heroTitle: {
    color: '#A9A9A9', 
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 2,
    zIndex: 10,
  },
  heroFadeOverlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 120, // Altura del difuminado
  },
  backButton: {
    position: 'absolute',
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
  },
  contentContainer: {
    paddingHorizontal: 28,
    paddingVertical: 10,
    alignItems: 'center',
  },
  description: {
    fontSize: 15,
    color: '#4A4A4A',
    textAlign: 'center',
    lineHeight: 24,
  },
  pueblosContainer: {
    paddingHorizontal: 20,
    paddingTop: 30,
    gap: 16, 
  },
  puebloCard: {
    width: '100%',
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  puebloCardImage: {
    width: '100%',
    height: '100%',
  },
  puebloCardOverlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '50%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.35)', 
  },
  puebloCardName: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  arrowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noPueblosText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
    fontStyle: 'italic',
  }
});