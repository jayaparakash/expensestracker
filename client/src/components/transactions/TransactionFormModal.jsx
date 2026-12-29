import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Modal from '../ui/Modal';
import Input, { fieldClass } from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { CATEGORY_NAMES } from '../../utils/categories';
import { toInputDate, todayInput } from '../../utils/format';
import { transactionAPI, getErrorMessage } from '../../services/api';

const emptyForm = () => ({
  title: '',
  amount: '',
  type: 'expense',
  category: 'Food',
  date: todayInput(),
  note: '',
});

// Basic client-side validation (the server validates again - never trust the client)
const validate = (form) => {
  const errors = {};
  if (!form.title.trim()) errors.title = 'Title is required';
  if (!form.amount || Number(form.amount) <= 0) errors.amount = 'Enter an amount greater than 0';
  if (!form.date) errors.date = 'Pick a date';
  return errors;
};

// Used for both "Add" and "Edit" - if `transaction` is passed we are editing
const TransactionFormModal = ({ isOpen, onClose, transaction, onSaved }) => {
  const isEdit = Boolean(transaction);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // Reset the form each time the modal opens
  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    setForm(
      transaction
        ? {
            title: transaction.title,
            amount: String(transaction.amount),
            type: transaction.type,
            category: transaction.category,
            date: toInputDate(transaction.date),
            note: transaction.note || '',
          }
        : emptyForm()
    );
  }, [isOpen, transaction]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  // Switching type picks a sensible default category
  const setType = (type) =>
    setForm((prev) => ({
      ...prev,
      type,
      category: type === 'income' ? 'Salary' : prev.category === 'Salary' ? 'Food' : prev.category,
    }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length) return setErrors(validationErrors);

    setSaving(true);
    try {
      const payload = { ...form, amount: Number(form.amount) };
      const saved = isEdit
        ? await transactionAPI.update(transaction._id, payload)
        : await transactionAPI.create(payload);
      toast.success(isEdit ? 'Transaction updated' : 'Transaction added');
      onSaved?.(saved);
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit transaction' : 'Add transaction'}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Income / Expense segmented toggle */}
        <div role="radiogroup" aria-label="Transaction type" className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          {['expense', 'income'].map((type) => {
            const active = form.type === type;
            const activeColor = type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400';
            return (
              <button
                key={type}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setType(type)}
                className={`rounded-lg py-2 text-sm font-medium capitalize transition ${
                  active ? `bg-white shadow-sm dark:bg-slate-900 ${activeColor}` : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        <Input
          id="title"
          name="title"
          label="Title"
          placeholder="e.g. Groceries"
          value={form.title}
          onChange={handleChange}
          error={errors.title}
          maxLength={100}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="amount"
            name="amount"
            type="number"
            label="Amount"
            placeholder="0.00"
            min="0.01"
            step="0.01"
            inputMode="decimal"
            value={form.amount}
            onChange={handleChange}
            error={errors.amount}
          />
          <Input
            id="date"
            name="date"
            type="date"
            label="Date"
            value={form.date}
            onChange={handleChange}
            error={errors.date}
          />
        </div>

        <Select
          id="category"
          name="category"
          label="Category"
          options={CATEGORY_NAMES}
          value={form.category}
          onChange={handleChange}
        />

        <div>
          <label htmlFor="note" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Note <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea
            id="note"
            name="note"
            rows={2}
            maxLength={300}
            value={form.note}
            onChange={handleChange}
            className={`${fieldClass(false)} resize-none`}
            placeholder="Anything to remember?"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            {isEdit ? 'Save changes' : 'Add transaction'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default TransactionFormModal;
