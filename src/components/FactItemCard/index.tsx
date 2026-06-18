import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import classnames from 'classnames';
import type { FactItem, FactStatus } from '@/types';
import styles from './index.module.scss';

interface FactItemCardProps {
  item: FactItem;
  onEdit: (item: FactItem) => void;
  onDelete: (id: string) => void;
}

const statusText: Record<FactStatus, string> = {
  confirmed: '已确认',
  verifying: '核实中',
  confidential: '不公开',
};

const FactItemCard: React.FC<FactItemCardProps> = ({ item, onEdit, onDelete }) => {
  return (
    <View className={classnames(styles.card, styles[item.status])}>
      <View className={styles.statusBar} />
      <View className={styles.header}>
        <Text className={styles.statusTag}>{statusText[item.status]}</Text>
      </View>
      <Text className={styles.content}>{item.content}</Text>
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

export default FactItemCard;
