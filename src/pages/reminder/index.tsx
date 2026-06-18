import React, { useState, useEffect } from 'react';
import { View, Text, Button, ScrollView } from '@tarojs/components';
import { useAppContext } from '@/store/AppContext';
import CheckListItem from '@/components/CheckListItem';
import styles from './index.module.scss';

const ReminderPage: React.FC = () => {
  const { state, setEventTime, toggleCheckItem, resetCheckList } = useAppContext();
  const [now, setNow] = useState(Date.now());
  const [showPicker, setShowPicker] = useState(false);
  const [pickerHours, setPickerHours] = useState(1);
  const [pickerMinutes, setPickerMinutes] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const checkedCount = state.reminder.checkList.filter(c => c.checked).length;
  const totalCount = state.reminder.checkList.length;

  const getCountdown = () => {
    if (!state.reminder.eventTime) return null;
    const diff = state.reminder.eventTime - now;
    if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0, isPast: true };
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return { hours, minutes, seconds, isPast: false };
  };

  const countdown = getCountdown();

  const handleQuickSet = (minutes: number) => {
    setEventTime(Date.now() + minutes * 60 * 1000);
  };

  const openPicker = () => {
    setPickerHours(1);
    setPickerMinutes(0);
    setShowPicker(true);
  };

  const confirmPicker = () => {
    const totalMs = (pickerHours * 60 + pickerMinutes) * 60 * 1000;
    setEventTime(Date.now() + totalMs);
    setShowPicker(false);
  };

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.headerCard}>
        <Text className={styles.title}>发言提醒</Text>
        <Text className={styles.subtitle}>
          发布会前逐项检查，确保口径准确、情绪稳定。
        </Text>

        <View className={styles.countdownSection}>
          <Text className={styles.countdownLabel}>距离发布会</Text>

          {countdown ? (
            <>
              <View className={styles.countdownDisplay}>
                <View className={styles.timeBlock}>
                  <Text className={styles.num}>{pad(countdown.hours)}</Text>
                  <Text className={styles.unit}>小时</Text>
                </View>
                <Text className={styles.timeSep}>:</Text>
                <View className={styles.timeBlock}>
                  <Text className={styles.num}>{pad(countdown.minutes)}</Text>
                  <Text className={styles.unit}>分钟</Text>
                </View>
                <Text className={styles.timeSep}>:</Text>
                <View className={styles.timeBlock}>
                  <Text className={styles.num}>{pad(countdown.seconds)}</Text>
                  <Text className={styles.unit}>秒</Text>
                </View>
              </View>
              <View className={styles.timeActions}>
                <Button className={[styles.timeBtn, styles.setTimeBtn].join(' ')} onClick={openPicker}>
                  重新设置
                </Button>
                <Button
                  className={[styles.timeBtn, styles.clearTimeBtn].join(' ')}
                  onClick={() => setEventTime(null)}
                >
                  清除
                </Button>
              </View>
            </>
          ) : (
            <View className={styles.emptyTimeBox}>
              <Text className={styles.emptyTimeText}>
                请设置发布会时间{'\n'}系统将自动倒计时并提醒
              </Text>
              <View className={styles.timeActions}>
                <Button className={[styles.timeBtn, styles.setTimeBtn].join(' ')} onClick={openPicker}>
                  设置时间
                </Button>
              </View>
            </View>
          )}

          <View className={styles.quickBtns}>
            <Button className={styles.quickBtn} onClick={() => handleQuickSet(10)}>
              10分钟后
            </Button>
            <Button className={styles.quickBtn} onClick={() => handleQuickSet(30)}>
              30分钟后
            </Button>
            <Button className={styles.quickBtn} onClick={() => handleQuickSet(60)}>
              1小时后
            </Button>
            <Button className={styles.quickBtn} onClick={() => handleQuickSet(120)}>
              2小时后
            </Button>
          </View>
        </View>
      </View>

      {countdown && !countdown.isPast && countdown.hours === 0 && countdown.minutes <= 10 && (
        <View className={styles.urgentBanner}>
          <Text className={styles.icon}>⏰</Text>
          <Text className={styles.text}>距离发布会不足10分钟，请立即完成以下检查！</Text>
        </View>
      )}

      <View className={styles.checkCard}>
        <View className={styles.checkHeader}>
          <Text className={styles.checkTitle}>会前检查清单</Text>
          <View className={styles.checkProgress}>
            <Text className={styles.progressText}>
              {checkedCount} / {totalCount}
            </Text>
            <Button className={styles.resetBtn} onClick={resetCheckList}>
              重置
            </Button>
          </View>
        </View>
        {state.reminder.checkList.map(item => (
          <CheckListItem key={item.id} item={item} onClick={toggleCheckItem} />
        ))}
      </View>

      {showPicker && (
        <View className={styles.modalOverlay} onClick={() => setShowPicker(false)}>
          <View className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <Text className={styles.modalTitle}>设置发布会倒计时</Text>
            <View className={styles.pickerWrap}>
              <View className={styles.pickerItem}>
                <Text className={styles.pickerLabel}>小时</Text>
                <Text className={styles.pickerValue}>{pad(pickerHours)}</Text>
                <View className={styles.pickerBtns}>
                  <Button
                    className={styles.pickerBtn}
                    onClick={() => setPickerHours(Math.max(0, pickerHours - 1))}
                  >
                    -
                  </Button>
                  <Button
                    className={styles.pickerBtn}
                    onClick={() => setPickerHours(Math.min(23, pickerHours + 1))}
                  >
                    +
                  </Button>
                </View>
              </View>
              <View className={styles.pickerItem}>
                <Text className={styles.pickerLabel}>分钟</Text>
                <Text className={styles.pickerValue}>{pad(pickerMinutes)}</Text>
                <View className={styles.pickerBtns}>
                  <Button
                    className={styles.pickerBtn}
                    onClick={() => setPickerMinutes(Math.max(0, pickerMinutes - 5))}
                  >
                    -
                  </Button>
                  <Button
                    className={styles.pickerBtn}
                    onClick={() => setPickerMinutes(Math.min(55, pickerMinutes + 5))}
                  >
                    +
                  </Button>
                </View>
              </View>
            </View>
            <View className={styles.modalActions}>
              <Button className={styles.cancelBtn} onClick={() => setShowPicker(false)}>
                取消
              </Button>
              <Button className={styles.saveBtn} onClick={confirmPicker}>
                确认
              </Button>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default ReminderPage;
