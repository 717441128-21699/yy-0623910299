import React, { useState } from 'react';
import { View, Text, Button, Textarea, ScrollView } from '@tarojs/components';
import { useAppContext } from '@/store/AppContext';
import type { QaItem } from '@/types';
import QaItemCard from '@/components/QaItemCard';
import styles from './index.module.scss';

const TEMPLATE_ANSWER = `1. 承认关注：我们高度关注此事，第一时间成立了专项工作组

2. 说明进展：目前正在全力调查/处理，已采取以下措施：[具体措施]

3. 给出时间：我们会在[明天上午/今天下午/XX日前]公布最新进展，请大家关注官方通报`;

const QaPage: React.FC = () => {
  const { state, addQa, updateQa, deleteQa } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<QaItem | null>(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const openAddModal = () => {
    setEditingItem(null);
    setQuestion('');
    setAnswer('');
    setShowModal(true);
  };

  const openEditModal = (item: QaItem) => {
    setEditingItem(item);
    setQuestion(item.question);
    setAnswer(item.answer);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!question.trim() || !answer.trim()) return;
    if (editingItem) {
      updateQa(editingItem.id, question.trim(), answer.trim());
    } else {
      addQa(question.trim(), answer.trim());
    }
    setShowModal(false);
  };

  const applyTemplate = () => {
    setAnswer(TEMPLATE_ANSWER);
  };

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.headerCard}>
        <Text className={styles.title}>敏感问答</Text>
        <Text className={styles.subtitle}>
          预判记者可能追问的问题，提前准备口径，避免临场失言。
        </Text>
        <View className={styles.tipBox}>
          <Text className={styles.tipTitle}>💡 标准回答框架</Text>
          <Text className={styles.tipText}>
            ① 先承认关注 → ② 说明当前进展 → ③ 给出下一次更新时间
          </Text>
        </View>
      </View>

      <Button className={styles.addBtn} onClick={openAddModal}>
        + 添加问答预案
      </Button>

      {state.qaList.length > 0 && (
        <View className={styles.sectionTitle}>
          <Text className={styles.label}>问答预案列表</Text>
          <Text className={styles.count}>{state.qaList.length} 条</Text>
        </View>
      )}

      {state.qaList.length === 0 ? (
        <View className={styles.emptyState}>
          <Text className={styles.icon}>💬</Text>
          <Text className={styles.text}>还没有问答预案，点击上方按钮添加</Text>
        </View>
      ) : (
        state.qaList.map(item => (
          <QaItemCard
            key={item.id}
            item={item}
            onEdit={openEditModal}
            onDelete={deleteQa}
          />
        ))
      )}

      {showModal && (
        <View className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <View className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <Text className={styles.modalTitle}>
              {editingItem ? '编辑问答' : '添加问答'}
            </Text>

            <Text className={styles.fieldLabel}>记者可能问：</Text>
            <Textarea
              className={styles.inputArea}
              placeholder="输入可能的问题，例如：为什么没有及时通报？"
              value={question}
              onInput={e => setQuestion(e.detail.value)}
              maxlength={200}
              autoHeight
            />

            <Text className={styles.fieldLabel}>参考回答：</Text>

            {!editingItem && !answer && (
              <View className={styles.answerGuide}>
                <Text className={styles.guideTitle}>📝 回答边界提示</Text>
                <View className={styles.guideSteps}>
                  <View className={styles.step}>
                    <Text className={styles.num}>1</Text>
                    <Text>先承认关注：表明重视，避免"冷漠"印象</Text>
                  </View>
                  <View className={styles.step}>
                    <Text className={styles.num}>2</Text>
                    <Text>说明进展：只讲已确认事实，不推测原因</Text>
                  </View>
                  <View className={styles.step}>
                    <Text className={styles.num}>3</Text>
                    <Text>给出时间：明确下次通报的时间点</Text>
                  </View>
                </View>
                <Button className={styles.useTemplateBtn} onClick={applyTemplate}>
                  使用标准模板
                </Button>
              </View>
            )}

            <Textarea
              className={[styles.inputArea, styles.answerArea].join(' ')}
              placeholder="输入参考回答内容..."
              value={answer}
              onInput={e => setAnswer(e.detail.value)}
              maxlength={800}
              autoHeight
            />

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

export default QaPage;
