import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import jadwal from '../data/jadwal';
import ScreenHeader from '../components/ScreenHeader';
import Badge from '../components/Badge';
import colors from '../theme/colors';

function SectionHeader({ section }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionDot} />
      <Text style={styles.sectionHeaderText}>{section.hari}</Text>
      <Text style={styles.sectionCount}>{section.data.length} kelas</Text>
    </View>
  );
}

function JadwalItem({ item }) {
  return (
    <View style={styles.item}>
      <View style={styles.jamCol}>
        <Text style={styles.jamText}>{item.jam.split(' - ')[0]}</Text>
        <View style={styles.jamLine} />
        <Text style={styles.jamTextMuted}>{item.jam.split(' - ')[1]}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardTopRow}>
          <Text style={styles.matkulText}>{item.matkul}</Text>
          <Badge label={item.jenis} />
        </View>

        <View style={styles.ruanganRow}>
          <Ionicons name="location-outline" size={14} color={colors.textMuted} />
          <Text style={styles.ruanganText}>{item.ruangan}</Text>
        </View>
      </View>
    </View>
  );
}

export default function JadwalScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenHeader
        icon="time-outline"
        title="Jadwal Mingguan"
        subtitle="Jadwal kuliah dikelompokkan per hari"
      />

      <SectionList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        sections={jadwal.map((s) => ({ ...s, title: s.hari }))}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JadwalItem item={item} />}
        renderSectionHeader={({ section }) => <SectionHeader section={section} />}
        stickySectionHeadersEnabled
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        SectionSeparatorComponent={() => <View style={{ height: 4 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 14,
    paddingTop: 6,
    paddingBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryDark,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    marginTop: 12,
    marginBottom: 8,
  },
  sectionDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.accent,
    marginRight: 7,
  },
  sectionHeaderText: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  sectionCount: {
    fontSize: 10.5,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
  },
  item: {
    flexDirection: 'row',
  },
  jamCol: {
    width: 50,
    alignItems: 'center',
    paddingTop: 4,
  },
  jamText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
  },
  jamLine: {
    width: 1.5,
    flex: 1,
    minHeight: 14,
    backgroundColor: colors.border,
    marginVertical: 3,
  },
  jamTextMuted: {
    fontSize: 10.5,
    color: colors.textMuted,
  },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 3,
    borderLeftColor: colors.leaf,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 6,
  },
  matkulText: {
    flex: 1,
    flexShrink: 1,
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  ruanganRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  ruanganText: {
    fontSize: 12,
    color: colors.textSecondary,
    flexShrink: 1,
  },
});
