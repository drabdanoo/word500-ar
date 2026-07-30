import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function HelpModal({ visible, onClose }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>كيف تلعب؟</Text>
          <Text style={styles.text}>
            خمّن الكلمة السرية المكوّنة من ٥ أحرف خلال ٨ محاولات.
          </Text>
          <Text style={styles.text}>
            بعد كل محاولة تظهر ثلاث خانات ملوّنة تخبرك بعدد الأحرف — دون تحديد أيها:
          </Text>
          <Text style={[styles.text, { color: colors.green }]}>
            🟩 الأخضر: عدد الأحرف الصحيحة في مكانها الصحيح
          </Text>
          <Text style={[styles.text, { color: colors.yellow }]}>
            🟨 الأصفر: عدد الأحرف الموجودة في الكلمة لكن في مكان خاطئ
          </Text>
          <Text style={[styles.text, { color: colors.red }]}>
            🟥 الأحمر: عدد الأحرف غير الموجودة إطلاقاً
          </Text>
          <Text style={styles.text}>
            ملاحظة: الحروف موحّدة — (أ إ آ) تُعامل كـ (ا)، و(ى) كـ (ي)، و(ة) كـ (ه)،
            والتشكيل يُتجاهل.
          </Text>
          <Text style={styles.text}>
            💡 لتتبّع استنتاجاتك: المس أي حرف من محاولاتك السابقة لتلوينه
            (أحمر ← أصفر ← أخضر ← بلا لون)، وزر «مسح التحديد» أسفل لوحة المفاتيح
            يمحو كل الألوان دفعة واحدة. التلوين لك وحدك ولا يؤثر على اللعبة.
          </Text>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>فهمت!</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 420,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  text: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'right',
    marginBottom: 8,
    writingDirection: 'rtl',
  },
  closeButton: {
    backgroundColor: colors.green,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  closeText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
