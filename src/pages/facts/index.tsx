import React, { useState } from 'react';
import { View, Text, Button, Textarea, ScrollView } from '@tarojs/components';
import classnames from 'classnames';
import { useAppContext } from '@/store/AppContext';
import type { FactItem, FactStatus } from '@/types';
import FactItemCard from '@/components/FactItemCard';
import styles from './index.module.scss';

const FactsPage: React.FC = () => {
  const { state, addFact, updateFact, deleteFact } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<FactItem | null>(null);
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<FactStatus>('confirmed');

  const openAddModal = () => {
    setEditingItem(null);
    setContent('');
    setStatus('confirmed');
    setShowModal(true);
  };

  const openEditModal = (item: FactItem) => {
    setEditingItem(item);
    setContent(item.content);
    setStatus(item.status);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!content.trim()) return;
    if (editingItem) {
      updateFact(editingItem.id, content.trim(), status);
    } else {
      addFact(content.trim(), status);
    }
    setShowModal(false);
  };

  const confirmedFacts = state.facts.filter(f => f.status === 'confirmed');
  const verifyingFacts = state.facts.filter(f => f.status === 'verifying');
  const confidentialFacts = state.facts.filter(f => f.status === 'confidential');

  const renderSection = (title: string, list: FactItem[], statusColor: string) => {
    if (list.length === 0) return null;
    return (
      <View>
        <View className={styles.sectionTitle}>
          <Text className={styles.label}>{title}</Text>
          <Text className={styles.count}>{list.length} 条</Text>
        </View>
        {list.map(item => (
          <FactItemCard
            key={item.id}
            item={item}
            onEdit={openEditModal}
            onDelete={deleteFact}
          />
        ))}
      </View>
    );
  };

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.headerCard}>
        <Text className={styles.title}>事实卡</Text>
        <Text className={styles.subtitle}>
          采访前整理已知信息，用颜色区分确认状态，避免口误说错。
        </Text>
        <View className={styles.legend}>
          <View className={styles.legendItem}>
            <View className={styles.dot} style={{ background: '#00B42A' }} />
            <Text className={styles.text}>已确认 ✓</Text>
          </View>
          <View className={styles.legendItem}>
            <View className={styles.dot} style={{ background: '#FF7D00' }} />
            <Text className={styles.text}>核实中 ○</Text>
          </View>
          <View className={styles.legendItem}>
            <View className={styles.dot} style={{ background: '#F53F3F' }} />
            <Text className={styles.text}>不公开 ✕</Text>
          </View>
        </View>
      </View>

      <Button className={styles.addBtn} onClick={openAddModal}>
        + 添加事实条目
      </Button>

      {state.facts.length === 0 ? (
        <View className={styles.emptyState}>
          <Text className={styles.icon}>📋</Text>
          <Text className={styles.text}>还没有事实条目，点击上方按钮添加</Text>
        </View>
      ) : (
        <>
          {renderSection('已确认 · 可对外说明', confirmedFacts, '#00B42A')}
          {renderSection('核实中 · 需谨慎表述', verifyingFacts, '#FF7D00')}
          {renderSection('不公开 · 严禁披露', confidentialFacts, '#F53F3F')}
        </>
      )}

      {showModal && (
        <View className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <View className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <Text className={styles.modalTitle}>
              {editingItem ? '编辑事实' : '添加事实'}
            </Text>
            <Textarea
              className={styles.inputArea}
              placeholder="输入事实内容，例如：目前受影响人数为3人..."
              value={content}
              onInput={e => setContent(e.detail.value)}
              maxlength={500}
              autoHeight
            />
            <View className={styles.statusOptions}>
              {(['confirmed', 'verifying', 'confidential'] as FactStatus[]).map(s => (
                <Button
                  key={s}
                  className={classnames(
                    styles.statusOption,
                    status === s && styles.statusOptionActive,
                    status === s && styles[s]
                  )}
                  onClick={() => setStatus(s)}
                >
                  {s === 'confirmed' ? '已确认' : s === 'verifying' ? '核实中' : '不公开'}
                </Button>
              ))}
            </View>
            <View className={styles.modalActions}>
              <Button className={styles.cancelBtn} onClick={() => setShowModal(false)}>
                取消
              </Button>
              <Button className={styles.saveBtn} onClick={handleSave}>
                保存
              </Button>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default FactsPage;
