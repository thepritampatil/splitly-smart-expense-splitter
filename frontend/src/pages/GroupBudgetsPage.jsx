import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { PlusCircle, PiggyBank } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBudgetStore, useAuthStore } from '../store';
import { BudgetCard, CreateBudgetModal } from '../components/budgets';
import { EmptyState, SkeletonList } from '../components/ui';
import { PageContainer } from '../components/shell';
import PageTitle from '../components/ui/PageTitle';
import { fadeUpItem } from '../lib/motion';

export default function GroupBudgetsPage() {
  const { id: groupId } = useParams();
  const numericGroupId = parseInt(groupId, 10);

  const { fetchBudgets, createBudget, updateBudget, deleteBudget, getBudgetsForGroup, loading } =
    useBudgetStore();
  const { user } = useAuthStore();

  const [showModal, setShowModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const budgets = getBudgetsForGroup(numericGroupId);

  const load = useCallback(async () => {
    await fetchBudgets(numericGroupId);
  }, [numericGroupId, fetchBudgets]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (data) => {
    if (editingBudget) {
      return await updateBudget(numericGroupId, editingBudget.id, data);
    }
    return await createBudget(numericGroupId, data);
  };

  const handleEdit = (budget) => {
    setEditingBudget(budget);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingBudget(null);
  };

  const handleDeleteConfirm = async () => {
    if (!confirmDelete) return;
    await deleteBudget(numericGroupId, confirmDelete);
    setConfirmDelete(null);
  };

  const warningCount = budgets.filter(b => b.overBudget || b.nearLimit).length;

  return (
    <PageContainer maxWidth="2xl">
      <div className="page-hero mb-6">
        <PageTitle
          title="Group Budgets"
          subtitle="Set spending limits and track your group's expenses against them"
          emoji="💰"
          gradient
          action={
            <button
              type="button"
              onClick={() => { setEditingBudget(null); setShowModal(true); }}
              className="btn-primary flex items-center gap-2"
              id="create-budget-btn"
            >
              <PlusCircle size={16} />
              New budget
            </button>
          }
        />
      </div>

      {warningCount > 0 && (
        <div className="mb-5 rounded-xl border border-warning/40 bg-warning-light px-4 py-3 text-sm text-amber-800 dark:text-warning">
          ⚠️ {warningCount} budget{warningCount > 1 ? 's are' : ' is'} at or near the limit.
        </div>
      )}

      {loading && budgets.length === 0 ? (
        <SkeletonList count={3} />
      ) : budgets.length === 0 ? (
        <EmptyState
          icon={PiggyBank}
          title="No budgets yet"
          description="Create a budget to track your group's spending against a target limit."
          action={
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="btn-primary mt-3"
            >
              Create first budget
            </button>
          }
        />
      ) : (
        <div className="space-y-4">
          {budgets.map(budget => (
            <motion.div
              key={budget.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              variants={fadeUpItem}
              layout
            >
              <BudgetCard
                budget={budget}
                currentUserId={user?.id}
                onEdit={handleEdit}
                onDelete={(id) => setConfirmDelete(id)}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {showModal && (
        <CreateBudgetModal
          groupId={numericGroupId}
          existing={editingBudget}
          onSave={handleSave}
          onClose={handleCloseModal}
        />
      )}

      {/* Delete confirmation */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="mx-4 w-full max-w-sm rounded-3xl bg-surface border border-line shadow-elevated p-6 text-center">
            <p className="text-base font-semibold text-ink mb-2">Delete budget?</p>
            <p className="text-sm text-ink-secondary mb-5">
              This action cannot be undone. Expenses will not be affected.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="btn-danger flex-1"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </PageContainer>
  );
}
