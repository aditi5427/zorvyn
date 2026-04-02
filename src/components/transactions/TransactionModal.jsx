import { useState } from "react";
import Modal from "../ui/Modal";
import { CATEGORIES } from "../../data/categories";

const initialForm = {
    date: "",
    description: "",
    amount: "",
    category: "Food",
    type: "expense",
};

const getInitialForm = (editing) => {
    if (!editing) return initialForm;

    return {
        date: editing.date.slice(0, 10),
        description: editing.description,
        amount: String(editing.amount),
        category: editing.category,
        type: editing.type,
    };
};

const TransactionModal = ({ open, editing, onClose, onSubmit }) => {
    const [form, setForm] = useState(() => getInitialForm(editing));
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const validate = () => {
        const next = {};
        if (!form.date) next.date = "Date is required";
        if (!form.description.trim())
            next.description = "Description is required";
        if (!form.amount || Number(form.amount) <= 0)
            next.amount = "Amount must be greater than 0";
        if (!form.category) next.category = "Category is required";
        if (!form.type) next.type = "Type is required";
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setSubmitting(true);

        await new Promise((resolve) => {
            window.setTimeout(resolve, 350);
        });

        onSubmit({
            date: new Date(`${form.date}T10:00:00`).toISOString(),
            description: form.description.trim(),
            amount: Number(form.amount),
            category: form.category,
            type: form.type,
        });

        setSubmitting(false);
        onClose();
    };

    const inputCls =
        "mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:text-slate-100";

    return (
        <Modal
            open={open}
            onClose={onClose}
            title={editing ? "Edit Transaction" : "Add Transaction"}
        >
            <form className="space-y-3" onSubmit={handleSubmit}>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Date
                    <input
                        className={inputCls}
                        type="date"
                        value={form.date}
                        onChange={(e) =>
                            setForm((state) => ({
                                ...state,
                                date: e.target.value,
                            }))
                        }
                    />
                    {errors.date ? (
                        <span className="mt-1 block text-xs text-rose-500">
                            {errors.date}
                        </span>
                    ) : null}
                </label>

                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Description
                    <input
                        className={inputCls}
                        type="text"
                        value={form.description}
                        onChange={(e) =>
                            setForm((state) => ({
                                ...state,
                                description: e.target.value,
                            }))
                        }
                    />
                    {errors.description ? (
                        <span className="mt-1 block text-xs text-rose-500">
                            {errors.description}
                        </span>
                    ) : null}
                </label>

                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Amount
                    <input
                        className={inputCls}
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={form.amount}
                        onChange={(e) =>
                            setForm((state) => ({
                                ...state,
                                amount: e.target.value,
                            }))
                        }
                    />
                    {errors.amount ? (
                        <span className="mt-1 block text-xs text-rose-500">
                            {errors.amount}
                        </span>
                    ) : null}
                </label>

                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Category
                    <select
                        className={inputCls}
                        value={form.category}
                        onChange={(e) =>
                            setForm((state) => ({
                                ...state,
                                category: e.target.value,
                            }))
                        }
                    >
                        {CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </label>

                <fieldset>
                    <legend className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        Type
                    </legend>
                    <div className="mt-2 flex gap-3">
                        <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                            <input
                                type="radio"
                                checked={form.type === "income"}
                                onChange={() =>
                                    setForm((state) => ({
                                        ...state,
                                        type: "income",
                                    }))
                                }
                            />
                            Income
                        </label>
                        <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                            <input
                                type="radio"
                                checked={form.type === "expense"}
                                onChange={() =>
                                    setForm((state) => ({
                                        ...state,
                                        type: "expense",
                                    }))
                                }
                            />
                            Expense
                        </label>
                    </div>
                </fieldset>

                <div className="pt-1">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {submitting
                            ? "Saving..."
                            : editing
                              ? "Save Changes"
                              : "Add Transaction"}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default TransactionModal;
