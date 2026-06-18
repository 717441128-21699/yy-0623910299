import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import classnames from 'classnames';
import type { QaItem } from '@/types';
import styles from './index.module.scss';

interface QaItemCardProps {
  item: QaItem;
  onEdit: (item: QaItem) => void;
  onDelete: (id: string) => void;
}

const QaItemCard: React.FC<QaItemCardProps> = ({ item, onEdit, onDelete }) => {
  return (
    <View className={styles.card}>
      <Text className={styles.question}>Q: {item.question}</Text>
      <View className={styles.answerSection}>
        <Text className={styles.answerLabel}>参考回答框架</Text>
        <Text className={styles.answerContent}>{item.answer}</Text>
      </View>
      <View className={styles.actions}>
        <Button className={styles.actionBtn} onClick={() => onEdit(item)}>
          编辑
        </Button>
        <Button
          className={classnames(styles.actionBtn, styles.deleteBtn)}
          onClick={() => onDelete(item.id)}
        >
          删除
        </Button>
      </View>
    </View>
  );
};

export default QaItemCard;
