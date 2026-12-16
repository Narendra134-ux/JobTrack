import { useState, useEffect } from 'react';

const initialState = {
    companyName: '',
    jobRole: '',
    location: '',
    appliedDate: '',
    status: 'APPLIED',
    interviewDate: '',
    notes: ''
};

function ApplicationForm({ onSave, editingApplication, onCancel }) {

    const [form, setForm] = useState(initialState);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (editingApplication) {
            setForm({
                companyName: editingApplication.companyName ?? '',
                jobRole: editingApplication.jobRole ?? '',
                location: editingApplication.location ?? '',
                appliedDate: editingApplication.appliedDate ?? '',
                status: editingApplication.status?.toUpperCase() ?? 'APPLIED',
                interviewDate: editingApplication.interviewDate ?? '',
                notes: editingApplication.notes ?? ''
            });
        } else {
            setForm(initialState);
        }
    }, [editingApplication]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();
        setSaving(true);

        try {
            const success = await onSave({
                ...form,
                companyName: form.companyName.trim(),
                jobRole: form.jobRole.trim(),
                location: form.location.trim(),
                status: form.status.toUpperCase(),
                appliedDate: form.appliedDate || null,
                interviewDate: form.interviewDate || null,
                notes: form.notes.trim()
            });

            if (success) {
                setForm(initialState);
            }

        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="card shadow-sm mb-4">
            <div className="card-body p-4">

                <h4 className="mb-4">
                    {editingApplication
                        ? 'Update Application'
                        : 'Add Job Application'}
                </h4>

                <form onSubmit={handleSubmit}>

                    <div className="row g-3">

                        <div className="col-md-6">
                            <label className="form-label">
                                Company Name
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                name="companyName"
                                placeholder="Enter company name"
                                value={form.companyName}
                                onChange={handleChange}
                                maxLength={100}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">
                                Job Role
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                name="jobRole"
                                placeholder="Enter job role"
                                value={form.jobRole}
                                onChange={handleChange}
                                maxLength={100}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">
                                Location
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                name="location"
                                placeholder="Enter location"
                                value={form.location}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">
                                Applied Date
                            </label>
                            <input
                                type="date"
                                className="form-control"
                                name="appliedDate"
                                value={form.appliedDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">
                                Status
                            </label>
                            <select
                                className="form-select"
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                                required
                            >
                                <option value="APPLIED">Applied</option>
                                <option value="INTERVIEW">Interview</option>
                                <option value="OFFERED">Offered</option>
                                <option value="SELECTED">Selected</option>
                                <option value="REJECTED">Rejected</option>
                            </select>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">
                                Interview Date
                            </label>
                            <input
                                type="date"
                                className="form-control"
                                name="interviewDate"
                                value={form.interviewDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label">
                                Notes
                            </label>
                            <textarea
                                className="form-control"
                                name="notes"
                                rows="3"
                                placeholder="Enter additional information"
                                value={form.notes}
                                onChange={handleChange}
                                maxLength={255}
                            />
                        </div>

                    </div>

                    <div className="d-flex gap-2 mt-4">

                        <button
                            type="submit"
                            className="btn btn-primary px-4"
                            disabled={saving}
                        >
                            <i className="bi bi-plus-circle me-2"></i>

                            {saving
                                ? 'Saving...'
                                : editingApplication
                                    ? 'Update Application'
                                    : 'Add Application'}
                        </button>

                        {editingApplication && (
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={onCancel}
                                disabled={saving}
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>

            </div>
        </div>
    );
}

export default ApplicationForm;