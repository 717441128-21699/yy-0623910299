import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import type { CheckItem } from '@/types';
import styles from './index.module.scss';

interface CheckListItemProps {
  item: CheckItem;
  onClick: (id: string) => void;
}

const CheckListItem: React.FC<CheckListItemProps> = ({ item, onClick }) => {
  return (
    <View className={styles.item} onClick={() => onClick(item.id)}>
      <View className={classnames(styles.checkbox, item.checked && styles.checked)}>
        <View className={styles.checkMark} />
      </View>
      <View className={styles.content}>
        <Text className={classnames(styles.label, item.checked && styles.labelChecked)}>
          {item.label}
        </Text>
        <Text className={styles.description}>{item.description}</Text>
      </View>
    </View>
  );
};

export default CheckListItem;
