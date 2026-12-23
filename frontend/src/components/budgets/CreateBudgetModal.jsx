import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES = [
  { value: '', label: 'All categories' },
  { value: 'FOOD', label: 'Food & Dining' },
  { value: 'UTILITIES', label: 'Utilities' },
  { value: 'INTERNET', label: 'Internet' },
  { value: 'TRAVEL', label: 'Travel' },
  { value: 'SHOPPING', label: 'Shopping' },
  { value: 'RENT', label: 'Rent' },
  { value: 'OTHER', label: 'Other' },
];

function getMonthDefaults() {
  const now = new Date();
  const y = now.getFullYear(), m = String(now.getMonth() + 1).padStart(2, '0');
  const lastDay = new Date(y, now.getMonth() + 1, 0).getDate();
  return { startDate: `${y}-${m}-01`, endDate: `${y}-${m}-${lastDay}` };
}

export default function CreateBudgetModal({ groupId, onSave, onClose, existing }) {
  const defaults = existing
    ? {
        name: existing.name,
        amount: String(existing.amount),
        category: existing.category || '',
        periodType: existing.periodType,
        startDate: existing.startDate,
        endDate: existing.endDate,
      }
    : {
        name: 'Monthly Budget',
        amount: '',
        category: '',
        periodType: 'MONTHLY',
        ...getMonthDefaults(),
      };

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm({
    defaultValues: defaults,
  });

  const periodType = watch('periodType');

  const handlePeriodChange = (e) => {
    const val = e.target.value;
    setValue('periodType', val);
    if (val === 'MONTHLY') {
      const d = getMonthDefaults();
      setValue('startDate', d.startDate);
      setValue('endDate', d.endDate);
    }
  };

  const onSubmit = async (data) => {
    const payload = {
      name: data.name.trim(),
      amount: parseFloat(data.amount),
      category: data.category || null,
      periodType: data.periodType,
      startDate: data.startDate,
      endDate: data.endDate,
    };

    if (payload.amount <= 0) {
      toast.error('Amount must be greater than 0');
      return;
    }
    if (new Date(payload.endDate) <= new Date(payload.startDate)) {
      toast.error('End date must be after start date');
      return;
    }

    const result = await onSave(payload);
    if (result) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={existing ? 'Edit budget' : 'Create budget'}
    >
      <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-surface border border-line shadow-elevated sm:mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-line">
          <h2 className="text-base font-semibold text-ink">
            {existing ? 'Edit Budget' : 'Create Budget'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost p-2 rounded-xl"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
          {/* Name */}
          <div>
            <label className="form-label" htmlFor="budget-name">Budget name</label>
            <input
              id="budget-name"
              type="text"
              className={`input-field ${errors.name ? 'border-danger' : ''}`}
              placeholder="e.g. October Groceries"
              {...register('name', { required: 'Name is required', maxLength: 50 })}
            />
            {errors.name && <p className="form-error">{errors.name.message}</p>}
          </div>

          {/* Amount */}
          <div>
            <label className="form-label" htmlFor="budget-amount">Budget limit (₹)</label>
            <input
              id="budget-amount"
              type="number"
              min="1"
              step="0.01"
              className={`input-field ${errors.amount ? 'border-danger' : ''}`}
              placeholder="5000"
              {...register('amount', { required: 'Amount is required', min: 1 })}
            />
            {errors.amount && <p className="form-error">{errors.amount.message}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="form-label" htmlFor="budget-category">Category (optional)</label>
            <select
              id="budget-category"
              className="input-field"
              {...register('category')}
            >
              {CATEGORIES.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            <p className="mt-1 text-xs text-ink-muted">
              Leave as "All categories" to track total group spending
            </p>
          </div>

          {/* Period Type */}
          <div>
            <label className="form-label">Period type</label>
            <div className="flex gap-2">
              {['MONTHLY', 'CUSTOM'].map(pt => (
                <button
                  key={pt}
                  type="button"
                  onClick={() => handlePeriodChange({ target: { value: pt } })}
                  className={`flex-1 rounded-xl border py-2 text-sm font-medium transition-colors ${
                    periodType === pt
                      ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300'
                      : 'border-line bg-canvas text-ink-secondary hover:border-brand-300'
                  }`}
                >
                  {pt === 'MONTHLY' ? 'Monthly' : 'Custom range'}
                </button>
              ))}
            </div>
          </div>

          {/* Date range */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label" htmlFor="budget-start">Start date</label>
              <input
                id="budget-start"
                type="date"
                className="input-field"
                {...register('startDate', { required: 'Required' })}
              />
            </div>
            <div>
              <label className="form-label" htmlFor="budget-end">End date</label>
              <input
                id="budget-end"
                type="date"
                className="input-field"
                {...register('endDate', { required: 'Required' })}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary flex-1"
            >
              {isSubmitting ? 'Saving…' : existing ? 'Save changes' : 'Create budget'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
