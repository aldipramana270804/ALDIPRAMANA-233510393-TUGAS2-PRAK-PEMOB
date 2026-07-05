import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import matkul from '../data/matkul';
import ScreenHeader from '../components/ScreenHeader';
import colors from '../theme/colors';

export default function RingkasanScreen() {
  const totalSks = matkul.reduce((total, item) => total + item.sks, 0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenHeader
        icon="library-outline"
        title="Ringkasan Mata Kuliah"
        subtitle={`${matkul.length} mata kuliah · ${totalSks} SKS semester ini`}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/*
          Sesuai ketentuan tugas, daftar mata kuliah dirender
          menggunakan .map() pada array statis "matkul".
        */}
        {matkul.map((item) => (
          <View key={item.kode} style={styles.card}>
            <View style={styles.cardIcon}>
              <Ionicons name={item.icon} size={22} color={colors.primary} />
            </View>

            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{item.nama}</Text>

              <View style={styles.metaRow}>
                <View style={styles.metaChip}>
                  <Text style={styles.metaChipText}>{item.kode}</Text>
                </View>
                <View style={styles.metaChip}>
                  <Text style={styles.metaChipText}>{item.sks} SKS</Text>
                </View>
              </View>

              <View style={styles.dosenRow}>
                <Ionicons
                  name="person-outline"
                  size={14}
                  color={colors.textSecondary}
                />
                <Text style={styles.dosenText}>{item.dosen}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#4E3524',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  cardBody: {
    flex: 1,
    flexShrink: 1,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 5,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 6,
  },
  metaChip: {
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  metaChipText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: colors.moss,
  },
  dosenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dosenText: {
    fontSize: 12,
    color: colors.textSecondary,
    flexShrink: 1,
  },
});
