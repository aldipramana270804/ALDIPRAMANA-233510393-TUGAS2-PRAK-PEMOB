import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function Badge({ label }) {
  const isPraktikum = label?.toLowerCase() === 'praktikum';
  const bg = isPraktikum ? colors.praktikum : colors.teori;

  return (
    <View style={[styles.badge, { backgroundColor: `${bg}1F`, borderColor: bg }]}>
      <Text style={[styles.text, { color: bg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 16,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 9.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.2,
  },
});
