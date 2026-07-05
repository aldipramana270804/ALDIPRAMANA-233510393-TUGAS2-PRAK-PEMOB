import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import pertemuan from '../data/pertemuan';
import ScreenHeader from '../components/ScreenHeader';
import colors from '../theme/colors';

// Ganti ke [] untuk melihat tampilan ListEmptyComponent
const DATA_PERTEMUAN = pertemuan;

function PertemuanItem({ item }) {
  return (
    <View style={styles.item}>
      <View style={styles.bulletCol}>
        <View style={styles.bullet}>
          <Text style={styles.bulletText}>{item.ke}</Text>
        </View>
      </View>

      <View style={styles.itemBody}>
        <Text style={styles.itemMatkul}>{item.matkul}</Text>
        <Text style={styles.itemTopik}>{item.topik}</Text>

        <View style={styles.tanggalRow}>
          <Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
          <Text style={styles.tanggalText}>{item.tanggal}</Text>
        </View>
      </View>
    </View>
  );
}

function ListHeader() {
  return (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>Semua Pertemuan</Text>
      <Text style={styles.listHeaderSubtitle}>
        Total {DATA_PERTEMUAN.length} pertemuan · Semester Ganjil 2025/2026
      </Text>
    </View>
  );
}

function ListEmpty() {
  return (
    <View style={styles.emptyWrap}>
      <Ionicons name="file-tray-outline" size={40} color={colors.textMuted} />
      <Text style={styles.emptyTitle}>Belum ada data pertemuan</Text>
      <Text style={styles.emptySubtitle}>
        Data pertemuan akan muncul di sini setelah tersedia.
      </Text>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

export default function PertemuanScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenHeader
        icon="calendar-outline"
        title="Daftar Pertemuan"
        subtitle="Seluruh pertemuan mata kuliah"
      />

      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        data={DATA_PERTEMUAN}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PertemuanItem item={item} />}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        showsVerticalScrollIndicator={false}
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
    paddingTop: 14,
    paddingBottom: 16,
    flexGrow: 1,
  },
  listHeader: {
    marginBottom: 12,
  },
  listHeaderTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  listHeaderSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  separator: {
    height: 8,
  },
  item: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bulletCol: {
    marginRight: 10,
    justifyContent: 'flex-start',
  },
  bullet: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bulletText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  itemBody: {
    flex: 1,
    flexShrink: 1,
  },
  itemMatkul: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  itemTopik: {
    fontSize: 12.5,
    color: colors.textSecondary,
    marginTop: 2,
  },
  tanggalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  tanggalText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  emptySubtitle: {
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});
