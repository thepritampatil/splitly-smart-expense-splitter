import { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { EmptyState, SkeletonList } from '../ui';
import { ExpenseCard } from '../domain';
import { StaggerGrid } from '../motion';
import ExpenseToolbar from './ExpenseToolbar';
import ExpenseTable from './ExpenseTable';
import ExpenseDetailDrawer from './ExpenseDetailDrawer';
import { useIsMobile } from '../../hooks/useMediaQuery';

export default function ExpenseListPanel({
  expenses = [],
  loading = false,
  currentUserId,
  onAddExpense,
  onEdit,
  onDelete,
}) {
  const isMobile = useIsMobile();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [viewMode, setViewMode] = useState(isMobile ? 'cards' : 'table');
  const [selectedExpense, setSelectedExpense] = useState(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return expenses.filter((e) => {
      const matchCat = categoryFilter === 'ALL' || e.category === categoryFilter;
      const matchSearch =
        !q ||
        e.description?.toLowerCase().includes(q) ||
        e.paidBy?.fullName?.toLowerCase().includes(q) ||
        e.category?.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [expenses, search, categoryFilter]);

  const effectiveView = isMobile ? 'cards' : viewMode;

  const handleSelect = (expense) => setSelectedExpense(expense);

  const handleEdit = (expense) => {
    setSelectedExpense(null);
    onEdit?.(expense);
  };

  const handleDelete = (expense) => {
    setSelectedExpense(null);
    onDelete?.(expense);
  };

  if (loading) {
    return <SkeletonList count={4} />;
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-ink">Group expenses</h2>
          <p className="text-xs text-ink-secondary">{expenses.length} total</p>
        </div>
        {onAddExpense && (
          <button type="button" onClick={onAddExpense} className="btn-primary text-sm touch-manipulation">
            <Plus size={14} /> Add expense
          </button>
        )}
      </div>

      {expenses.length === 0 ? (
        <EmptyState
          emoji="🍕"
          title="No expenses yet"
          description="Split the first pizza, rent, or trip cost with your group."
          action={
            onAddExpense && (
              <button type="button" onClick={onAddExpense} className="btn-primary text-sm">
                <Plus size={14} /> Add expense
              </button>
            )
          }
        />
      ) : (
        <>
          <ExpenseToolbar
            search={search}
            onSearchChange={setSearch}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            totalCount={expenses.length}
            filteredCount={filtered.length}
          />

          {filtered.length === 0 ? (
            <EmptyState
              emoji="🔍"
              title="No matching expenses"
              description="Try a different search or category filter."
            />
          ) : effectiveView === 'table' ? (
            <ExpenseTable
              expenses={filtered}
              currentUserId={currentUserId}
              onSelect={handleSelect}
              onEdit={onEdit ? handleEdit : undefined}
              onDelete={onDelete ? handleDelete : undefined}
            />
          ) : (
            <StaggerGrid className="space-y-2.5">
              {filtered.map((e) => (
                <ExpenseCard
                  key={e.id}
                  expense={e}
                  currentUserId={currentUserId}
                  onClick={() => handleSelect(e)}
                  onEdit={onEdit ? handleEdit : undefined}
                  onDelete={onDelete ? handleDelete : undefined}
                />
              ))}
            </StaggerGrid>
          )}
        </>
      )}

      <ExpenseDetailDrawer
        expense={selectedExpense}
        onClose={() => setSelectedExpense(null)}
        currentUserId={currentUserId}
        onEdit={onEdit ? handleEdit : undefined}
        onDelete={onDelete ? handleDelete : undefined}
      />
    </>
  );
}
