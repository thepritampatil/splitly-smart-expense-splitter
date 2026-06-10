import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { IndianRupee, ChevronLeft, ChevronRight } from 'lucide-react';
import { Modal, FormField, CATEGORY_CONFIG } from '../ui';
import WizardStepIndicator from '../expense/WizardStepIndicator';
import SplitTypeSelector from '../expense/SplitTypeSelector';
import SplitPreviewBar from '../expense/SplitPreviewBar';
import SplitBreakdownList from '../expense/SplitBreakdownList';
import ParticipantSelector from '../expense/ParticipantSelector';
import useSplitCalculator from '../../hooks/useSplitCalculator';
import { buildParticipantsPayload, SPLIT_TYPES } from '../../lib/splitValidation';
import { useExpenseStore, useGroupStore, useAuthStore } from '../../store';

const CATEGORIES = Object.entries(CATEGORY_CONFIG).map(([k, v]) => ({ value: k, ...v }));

const WIZARD_STEPS = [
  { id: 'details', label: 'Details' },
  { id: 'participants', label: 'People' },
  { id: 'split', label: 'Split' },
  { id: 'preview', label: 'Preview' },
  { id: 'confirm', label: 'Confirm' },
];

const slide = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -16 },
};

export default function AddExpenseModal({ onClose, prefillGroupId = null, editExpense = null }) {
  const isEdit = !!editExpense;
  const { register, handleSubmit, watch, setValue, trigger, formState: { errors } } = useForm({
    defaultValues: editExpense
      ? {
          description: editExpense.description,
          amount: editExpense.amount,
          category: editExpense.category,
          splitType: editExpense.splitType,
          groupId: String(editExpense.groupId),
        }
      : {
          category: 'FOOD',
          splitType: 'EQUAL',
          groupId: prefillGroupId ? String(prefillGroupId) : '',
        },
  });

  const { groups } = useGroupStore();
  const { createExpense, updateExpense, fetchBalances } = useExpenseStore();
  const { user } = useAuthStore();

  const [step, setStep] = useState(0);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [exactAmounts, setExactAmounts] = useState({});
  const [percentages, setPercentages] = useState({});
  const [loading, setLoading] = useState(false);

  const watchGroupId = watch('groupId');
  const watchAmount = watch('amount');
  const watchSplitType = watch('splitType');
  const watchDescription = watch('description');
  const watchCategory = watch('category');

  useEffect(() => {
    if (watchGroupId) {
      const group = groups.find((g) => String(g.id) === String(watchGroupId));
      if (group?.members && !editExpense) {
        const accepted = group.members.filter((m) => m.status === 'ACCEPTED');
        const ids = accepted.map((m) => m.user.id);
        setSelectedMembers(ids);
        const initAmt = {};
        const initPct = {};
        accepted.forEach((m) => {
          initAmt[m.user.id] = '';
          initPct[m.user.id] = '';
        });
        setExactAmounts(initAmt);
        setPercentages(initPct);
      }
    }
  }, [watchGroupId, groups, editExpense]);

  useEffect(() => {
    if (editExpense) {
      setSelectedMembers(editExpense.participants.map((p) => p.userId));
      if (editExpense.splitType === 'EXACT') {
        const amounts = {};
        editExpense.participants.forEach((p) => { amounts[p.userId] = String(p.shareAmount); });
        setExactAmounts(amounts);
      }
      if (editExpense.splitType === 'PERCENTAGE') {
        const pcts = {};
        editExpense.participants.forEach((p) => {
          pcts[p.userId] = String(p.sharePercentage ?? '');
        });
        setPercentages(pcts);
      }
    }
  }, [editExpense]);

  const currentGroupObj = groups.find((g) => String(g.id) === String(watchGroupId));
  const acceptedMembers = currentGroupObj?.members?.filter((m) => m.status === 'ACCEPTED') || [];

  const { shares, validation, allocated, remaining, amount } = useSplitCalculator({
    splitType: watchSplitType,
    total: watchAmount,
    selectedIds: selectedMembers,
    exactAmounts,
    percentages,
  });

  const toggleMember = (userId) => {
    setSelectedMembers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const canProceedStep = async () => {
    if (step === 0) {
      return trigger(['groupId', 'description', 'amount']);
    }
    if (step === 1) return selectedMembers.length > 0;
    if (step === 2) return true;
    if (step === 3) return validation.valid;
    return validation.valid && selectedMembers.length > 0;
  };

  const handleNext = async () => {
    const ok = await canProceedStep();
    if (!ok) return;
    setStep((s) => Math.min(s + 1, WIZARD_STEPS.length - 1));
  };

  const handleBack = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (data) => {
    if (!validation.valid || selectedMembers.length === 0) return;

    const participants = buildParticipantsPayload(
      data.splitType,
      parseFloat(data.amount),
      selectedMembers,
      exactAmounts,
      percentages
    );

    setLoading(true);
    const payload = {
      description: data.description,
      amount: parseFloat(data.amount),
      category: data.category,
      splitType: data.splitType,
      groupId: parseInt(data.groupId, 10),
      participants,
    };

    const result = editExpense
      ? await updateExpense(editExpense.id, payload)
      : await createExpense(payload);

    setLoading(false);
    if (result) {
      await fetchBalances(parseInt(data.groupId, 10));
      onClose();
    }
  };

  const splitMeta = SPLIT_TYPES.find((t) => t.value === watchSplitType);
  const categoryMeta = CATEGORIES.find((c) => c.value === watchCategory);

  return (
    <Modal
      title={isEdit ? 'Edit expense' : 'Add expense'}
      onClose={onClose}
      size="lg"
    >
      <WizardStepIndicator steps={WIZARD_STEPS} currentStep={step} />

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="details" {...slide} className="space-y-4">
              <FormField label="Group" required error={errors.groupId?.message}>
                <select
                  {...register('groupId', { required: 'Select a group' })}
                  className="input-field"
                  disabled={!!prefillGroupId && !isEdit}
                >
                  <option value="">Select a group…</option>
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>{g.avatar} {g.groupName}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Description" required error={errors.description?.message}>
                <input
                  {...register('description', { required: 'Description is required' })}
                  placeholder="Dinner, rent, groceries…"
                  className="input-field"
                />
              </FormField>

              <FormField label="Total amount (₹)" required error={errors.amount?.message}>
                <div className="relative">
                  <IndianRupee size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    {...register('amount', {
                      required: 'Amount is required',
                      min: { value: 0.01, message: 'Must be greater than 0' },
                    })}
                    placeholder="0.00"
                    className="input-field pl-9"
                  />
                </div>
              </FormField>

              <FormField label="Category">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {CATEGORIES.map((c) => (
                    <label
                      key={c.value}
                      className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-3 text-center transition-all touch-manipulation
                        ${watchCategory === c.value
                          ? 'border-brand-300 bg-brand-50 ring-1 ring-brand-200'
                          : 'border-line bg-surface hover:border-brand-200'}`}
                    >
                      <input
                        type="radio"
                        value={c.value}
                        {...register('category')}
                        className="sr-only"
                      />
                      <span className="text-xl">{c.emoji}</span>
                      <span className="text-[10px] font-medium text-ink-secondary">{c.label}</span>
                    </label>
                  ))}
                </div>
              </FormField>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="participants" {...slide}>
              <p className="mb-3 text-sm text-ink-secondary">
                Who should be included in this split?
              </p>
              {acceptedMembers.length === 0 ? (
                <p className="py-8 text-center text-sm text-ink-muted">Select a group with members first.</p>
              ) : (
                <ParticipantSelector
                  members={acceptedMembers}
                  selectedIds={selectedMembers}
                  onToggle={toggleMember}
                  currentUserId={user?.id}
                  splitType={watchSplitType}
                  shares={shares}
                />
              )}
              {selectedMembers.length === 0 && (
                <p className="mt-2 text-xs text-danger">Select at least one person</p>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="split" {...slide} className="space-y-4">
              <FormField label="Split method">
                <SplitTypeSelector
                  value={watchSplitType}
                  onChange={(v) => setValue('splitType', v)}
                />
              </FormField>

              {amount > 0 && (
                <SplitPreviewBar
                  total={amount}
                  allocated={allocated}
                  remaining={remaining}
                  validation={validation}
                  splitType={watchSplitType}
                />
              )}

              <ParticipantSelector
                members={acceptedMembers.filter((m) => selectedMembers.includes(m.user.id))}
                selectedIds={selectedMembers}
                onToggle={toggleMember}
                currentUserId={user?.id}
                splitType={watchSplitType}
                shares={shares}
                exactAmounts={exactAmounts}
                percentages={percentages}
                onExactChange={(id, val) => setExactAmounts((a) => ({ ...a, [id]: val }))}
                onPercentChange={(id, val) => setPercentages((p) => ({ ...p, [id]: val }))}
                showAmountInputs={watchSplitType !== 'EQUAL'}
              />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="preview" {...slide} className="space-y-4">
              <SplitPreviewBar
                total={amount}
                allocated={allocated}
                remaining={remaining}
                validation={validation}
                splitType={watchSplitType}
              />
              <SplitBreakdownList
                shares={shares}
                members={acceptedMembers.filter((m) => selectedMembers.includes(m.user.id))}
                splitType={watchSplitType}
                total={amount}
              />
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="confirm" {...slide} className="space-y-4">
              <div className="rounded-2xl border border-line bg-canvas/50 p-4 space-y-3 text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-ink-secondary">Description</span>
                  <span className="font-medium text-ink text-right">{watchDescription}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-secondary">Amount</span>
                  <span className="font-bold text-ink">₹{amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-secondary">Category</span>
                  <span className="text-ink">
                    {categoryMeta?.emoji} {categoryMeta?.label}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-secondary">Split</span>
                  <span className="text-ink">
                    {splitMeta?.emoji} {splitMeta?.label} · {selectedMembers.length} people
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-secondary">Group</span>
                  <span className="text-ink">{currentGroupObj?.groupName}</span>
                </div>
              </div>
              <SplitBreakdownList
                shares={shares}
                members={acceptedMembers.filter((m) => selectedMembers.includes(m.user.id))}
                splitType={watchSplitType}
                total={amount}
                animated={false}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="sticky-actions -mx-5 mt-6 flex gap-3 sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0">
          {step > 0 ? (
            <button
              type="button"
              onClick={handleBack}
              className="btn-secondary min-h-[44px] flex-1 justify-center touch-manipulation"
            >
              <ChevronLeft size={16} /> Back
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary min-h-[44px] flex-1 justify-center touch-manipulation"
            >
              Cancel
            </button>
          )}

          {step < WIZARD_STEPS.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="btn-primary min-h-[44px] flex-1 justify-center touch-manipulation"
            >
              Next <ChevronRight size={16} />
            </button>
          ) : (
            <button
              type="submit"
              disabled={loading || !validation.valid || selectedMembers.length === 0}
              className="btn-primary min-h-[44px] flex-1 justify-center touch-manipulation"
            >
              {loading ? 'Saving…' : isEdit ? 'Update expense' : 'Add expense'}
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
}
