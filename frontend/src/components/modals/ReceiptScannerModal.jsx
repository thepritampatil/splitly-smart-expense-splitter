import { useState, useRef, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { X, Camera, Upload, AlertCircle, CheckCircle, Loader2, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';
import { receiptAPI } from '../../services/api';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const CATEGORIES = [
  'FOOD', 'UTILITIES', 'INTERNET', 'TRAVEL', 'SHOPPING', 'RENT', 'OTHER',
];

const SPLIT_TYPES = ['EQUAL', 'EXACT', 'PERCENTAGE'];

export default function ReceiptScannerModal({ onClose, onCreateExpense, groups, currentUserId }) {
  const [stage, setStage] = useState('upload'); // upload | processing | review
  const [preview, setPreview] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [scanNote, setScanNote] = useState('');
  const [file, setFile] = useState(null);
  const [processingError, setProcessingError] = useState(null);
  const fileInputRef = useRef();

  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } =
    useForm({
      defaultValues: {
        description: '',
        amount: '',
        category: 'OTHER',
        splitType: 'EQUAL',
        groupId: groups?.[0]?.id || '',
      },
    });

  const selectedGroupId = watch('groupId');
  const selectedGroup = groups?.find(g => String(g.id) === String(selectedGroupId));

  const handleFile = useCallback((selectedFile) => {
    if (!selectedFile) return;
    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      toast.error('Only JPEG, PNG, and WebP images are supported');
      return;
    }
    if (selectedFile.size > MAX_FILE_SIZE) {
      toast.error('File must be smaller than 10 MB');
      return;
    }
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setProcessingError(null);
  }, []);

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFile(dropped);
  };

  const handleProcess = async () => {
    if (!file) return;
    setStage('processing');
    setProcessingError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await receiptAPI.scan(formData);
      const result = res.data;
      setScanResult(result);
      setScanNote(result.note || '');

      // Pre-fill form from OCR result
      if (result.merchant) setValue('description', result.merchant);
      if (result.total) setValue('amount', String(Number(result.total).toFixed(2)));

      setStage('review');
    } catch (err) {
      const msg = err.response?.data?.message || 'Processing failed. Please enter details manually.';
      setProcessingError(msg);
      setScanResult(null);
      setScanNote('');
      setStage('review'); // still allow manual entry
    }
  };

  const handleRetry = () => {
    setFile(null);
    setPreview(null);
    setScanResult(null);
    setScanNote('');
    setProcessingError(null);
    setStage('upload');
  };

  const onSubmit = async (data) => {
    if (!data.groupId) {
      toast.error('Please select a group');
      return;
    }
    const members = selectedGroup?.members?.filter(m => m.status === 'ACCEPTED') || [];
    if (members.length === 0) {
      toast.error('No group members found');
      return;
    }

    const participants = members.map(m => ({ userId: m.userId || m.id }));
    const payload = {
      description: data.description.trim(),
      amount: parseFloat(data.amount),
      category: data.category,
      splitType: data.splitType,
      groupId: parseInt(data.groupId, 10),
      participants,
    };

    const success = await onCreateExpense(payload);
    if (success) onClose();
  };

  const confidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'text-success';
    if (confidence >= 0.5) return 'text-warning';
    return 'text-danger';
  };

  const confidenceLabel = (confidence) => {
    if (confidence >= 0.8) return 'Good quality';
    if (confidence >= 0.5) return 'Partial extraction';
    if (confidence === 0) return 'Not extracted';
    return 'Low confidence';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Scan receipt"
    >
      <div className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-surface border border-line shadow-elevated sm:mx-4 max-h-[90dvh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-line shrink-0">
          <div>
            <h2 className="text-base font-semibold text-ink">Scan Receipt</h2>
            <p className="text-xs text-ink-muted mt-0.5">
              {stage === 'upload' ? 'Upload a receipt image' :
               stage === 'processing' ? 'Extracting data…' :
               'Review and confirm'}
            </p>
          </div>
          <button type="button" onClick={onClose} className="btn-ghost p-2 rounded-xl" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* STAGE: UPLOAD */}
          {stage === 'upload' && (
            <>
              <div
                className="relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-line bg-canvas p-8 gap-3 cursor-pointer hover:border-brand-400 transition-colors"
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
                aria-label="Upload receipt image"
              >
                {preview ? (
                  <>
                    <img src={preview} alt="Receipt preview" className="max-h-48 rounded-xl object-contain shadow-sm" />
                    <p className="text-xs text-ink-secondary">{file?.name}</p>
                  </>
                ) : (
                  <>
                    <Upload size={32} className="text-ink-muted" />
                    <p className="text-sm font-medium text-ink-secondary text-center">
                      Drag & drop or click to upload
                    </p>
                    <p className="text-xs text-ink-muted">JPEG, PNG, WebP · max 10 MB</p>
                  </>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => handleFile(e.target.files[0])}
                  aria-label="Choose receipt file"
                />
              </div>

              {/* Camera shortcut on mobile */}
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-line py-3 text-sm text-ink-secondary hover:bg-canvas"
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = 'image/*';
                  input.capture = 'environment';
                  input.onchange = (e) => handleFile(e.target.files[0]);
                  input.click();
                }}
              >
                <Camera size={16} />
                Take photo
              </button>

              <button
                type="button"
                disabled={!file}
                onClick={handleProcess}
                className="btn-primary w-full"
              >
                Extract receipt data
              </button>
              <button type="button" onClick={() => setStage('review')} className="btn-ghost w-full text-sm">
                Skip OCR — enter manually
              </button>
            </>
          )}

          {/* STAGE: PROCESSING */}
          {stage === 'processing' && (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <Loader2 size={36} className="text-brand-500 animate-spin" />
              <p className="text-sm font-medium text-ink">Processing your receipt…</p>
              <p className="text-xs text-ink-muted text-center">
                Extracting merchant, amounts, and line items
              </p>
            </div>
          )}

          {/* STAGE: REVIEW */}
          {stage === 'review' && (
            <form id="receipt-expense-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* OCR status */}
              {scanResult && (
                <div className={`flex items-start gap-2 rounded-xl border p-3 text-sm ${
                  scanResult.confidence >= 0.8
                    ? 'border-success/30 bg-success-light/50 text-emerald-800 dark:text-success'
                    : scanResult.confidence >= 0.5
                      ? 'border-warning/30 bg-warning-light text-amber-800'
                      : 'border-danger/30 bg-danger-light text-red-800'
                }`}>
                  {scanResult.confidence >= 0.8
                    ? <CheckCircle size={15} className="mt-0.5 shrink-0" />
                    : <AlertCircle size={15} className="mt-0.5 shrink-0" />}
                  <div>
                    <p className={`font-medium text-xs ${confidenceColor(scanResult.confidence)}`}>
                      OCR: {confidenceLabel(scanResult.confidence)}
                    </p>
                    {scanNote && <p className="mt-0.5 text-xs opacity-80">{scanNote}</p>}
                  </div>
                </div>
              )}
              {processingError && (
                <div className="flex items-start gap-2 rounded-xl border border-warning/30 bg-warning-light p-3 text-sm text-amber-800">
                  <AlertCircle size={15} className="mt-0.5 shrink-0" />
                  <p>{processingError}</p>
                </div>
              )}

              {/* Preview thumbnail */}
              {preview && (
                <div className="flex items-center gap-3">
                  <img src={preview} alt="Receipt" className="h-14 w-14 rounded-xl object-cover border border-line" />
                  <button type="button" onClick={handleRetry} className="btn-ghost text-xs flex items-center gap-1">
                    <RotateCcw size={12} />
                    Change image
                  </button>
                </div>
              )}

              {/* Description */}
              <div>
                <label className="form-label" htmlFor="rs-description">Description / Merchant</label>
                <input
                  id="rs-description"
                  type="text"
                  className={`input-field ${errors.description ? 'border-danger' : ''}`}
                  placeholder="e.g. Swiggy order, Petrol Station"
                  {...register('description', { required: 'Description is required' })}
                />
                {errors.description && <p className="form-error">{errors.description.message}</p>}
              </div>

              {/* Amount */}
              <div>
                <label className="form-label" htmlFor="rs-amount">Total amount (₹)</label>
                <input
                  id="rs-amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  className={`input-field ${errors.amount ? 'border-danger' : ''}`}
                  placeholder="0.00"
                  {...register('amount', { required: 'Amount is required', min: 0.01 })}
                />
                {errors.amount && <p className="form-error">{errors.amount.message}</p>}
                {scanResult?.subtotal && (
                  <p className="mt-1 text-xs text-ink-muted">
                    Subtotal: ₹{Number(scanResult.subtotal).toFixed(2)}
                    {scanResult.tax && ` · Tax: ₹${Number(scanResult.tax).toFixed(2)}`}
                  </p>
                )}
              </div>

              {/* Group */}
              <div>
                <label className="form-label" htmlFor="rs-group">Group</label>
                <select
                  id="rs-group"
                  className={`input-field ${errors.groupId ? 'border-danger' : ''}`}
                  {...register('groupId', { required: 'Group is required' })}
                >
                  <option value="">Select a group…</option>
                  {groups?.map(g => (
                    <option key={g.id} value={g.id}>{g.groupName}</option>
                  ))}
                </select>
                {errors.groupId && <p className="form-error">{errors.groupId.message}</p>}
              </div>

              {/* Category + Split type */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label" htmlFor="rs-category">Category</label>
                  <select id="rs-category" className="input-field" {...register('category')}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label" htmlFor="rs-split">Split type</label>
                  <select id="rs-split" className="input-field" {...register('splitType')}>
                    {SPLIT_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <p className="rounded-xl bg-brand-50 dark:bg-brand-500/10 border border-brand-100 dark:border-brand-500/20 px-3 py-2 text-xs text-brand-700 dark:text-brand-300">
                💡 The expense will be split equally among all active group members. 
                You can adjust participants after creation.
              </p>
            </form>
          )}
        </div>

        {/* Footer */}
        {stage === 'review' && (
          <div className="flex gap-3 p-5 border-t border-line shrink-0">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button
              type="submit"
              form="receipt-expense-form"
              disabled={isSubmitting}
              className="btn-primary flex-1"
            >
              {isSubmitting ? 'Creating…' : 'Create expense'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
