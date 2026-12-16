import { useState, useEffect } from 'react';
import ApplicationService from '../services/ApplicationService';

const initialFilters = {
    company: '',
    jobRole: '',
    status: '',
    sort: 'appliedDate,desc'
};

function ApplicationList({ applications, onEdit, onDelete }) {

    const [filters, setFilters] = useState(initialFilters);
    const [activeFilters, setActiveFilters] = useState(initialFilters);

    const [results, setResults] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const pageSize = 10;

    useEffect(() => {

        let active = true;

        const loadApplications = async () => {

            setLoading(true);
            setError('');

            try {

                const response =
                    await ApplicationService.getPaginatedApplications({
                        ...activeFilters,
                        page,
                        size: pageSize
                    });

                if (!active) return;

                const data = response.data;

                if (page > 0 && page >= data.totalPages) {
                    setPage(Math.max(0, data.totalPages - 1));
                    return;
                }

                setResults(data.content);
                setTotalPages(data.totalPages);
                setTotalElements(data.totalElements);

            } catch (err) {

                if (active) {
                    setError('Unable to load applications.');
                    setResults([]);
                }

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        };

        loadApplications();

        return () => {
            active = false;
        };

    }, [activeFilters, page, applications]);

    const handleChange = (e) => {

        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const handleSearch = (e) => {

        e.preventDefault();

        setPage(0);

        setActiveFilters({
            ...filters,
            company: filters.company.trim(),
            jobRole: filters.jobRole.trim()
        });
    };

    const handleReset = () => {

        setFilters(initialFilters);
        setActiveFilters({ ...initialFilters });
        setPage(0);
    };

    const getBadgeColor = (status) => {

        switch (status?.toUpperCase()) {

            case 'APPLIED':
                return 'primary';

            case 'INTERVIEW':
                return 'warning text-dark';

            case 'OFFERED':
                return 'info text-dark';

            case 'SELECTED':
                return 'success';

            case 'REJECTED':
                return 'danger';

            default:
                return 'secondary';
        }
    };

    return (
        <div className="card shadow-sm">

            <div className="card-body p-4">

                <h4 className="mb-4">
                    Job Applications
                </h4>

                <form onSubmit={handleSearch}>

                    <div className="row g-3 mb-3">

                        <div className="col-md-3">

                            <label className="form-label">
                                Company Name
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="company"
                                placeholder="Search company..."
                                value={filters.company}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="col-md-3">

                            <label className="form-label">
                                Job Role
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="jobRole"
                                placeholder="Search job role..."
                                value={filters.jobRole}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="col-md-3">

                            <label className="form-label">
                                Status
                            </label>

                            <select
                                className="form-select"
                                name="status"
                                value={filters.status}
                                onChange={handleChange}
                            >
                                <option value="">All Statuses</option>
                                <option value="APPLIED">Applied</option>
                                <option value="INTERVIEW">Interview</option>
                                <option value="OFFERED">Offered</option>
                                <option value="SELECTED">Selected</option>
                                <option value="REJECTED">Rejected</option>
                            </select>

                        </div>

                        <div className="col-md-3">

                            <label className="form-label">
                                Sort By
                            </label>

                            <select
                                className="form-select"
                                name="sort"
                                value={filters.sort}
                                onChange={handleChange}
                            >
                                <option value="appliedDate,desc">
                                    Newest First
                                </option>

                                <option value="appliedDate,asc">
                                    Oldest First
                                </option>

                                <option value="companyName,asc">
                                    Company A-Z
                                </option>

                                <option value="companyName,desc">
                                    Company Z-A
                                </option>

                                <option value="jobRole,asc">
                                    Job Role A-Z
                                </option>
                            </select>

                        </div>

                    </div>

                    <div className="d-flex gap-2 mb-4">

                        <button
                            type="submit"
                            className="btn btn-primary"
                        >
                            <i className="bi bi-search me-2"></i>
                            Search
                        </button>

                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={handleReset}
                        >
                            Reset
                        </button>

                    </div>

                </form>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                {loading ? (

                    <div className="text-center py-4">

                        <div
                            className="spinner-border text-primary"
                            role="status"
                        >
                            <span className="visually-hidden">
                                Loading...
                            </span>
                        </div>

                        <p className="mt-2">
                            Loading applications...
                        </p>

                    </div>

                ) : !error && (

                    <>

                        <p className="text-muted">

                            Total results: {totalElements}

                        </p>

                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead className="table-light">

                                    <tr>
                                        <th>Company</th>
                                        <th>Job Role</th>
                                        <th>Location</th>
                                        <th>Applied Date</th>
                                        <th>Status</th>
                                        <th>Interview Date</th>
                                        <th>Actions</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {results.map(app => (

                                        <tr key={app.id}>

                                            <td className="fw-semibold">
                                                {app.companyName}
                                            </td>

                                            <td>{app.jobRole}</td>

                                            <td>{app.location || '-'}</td>

                                            <td>{app.appliedDate || '-'}</td>

                                            <td>

                                                <span className={
                                                    `badge bg-${getBadgeColor(app.status)}`
                                                }>
                                                    {app.status || 'Unknown'}
                                                </span>

                                            </td>

                                            <td>
                                                {app.interviewDate || '-'}
                                            </td>

                                            <td className="text-nowrap">

                                                <button
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                    onClick={() => onEdit(app)}
                                                    title="Edit Application"
                                                    aria-label="Edit application"
                                                >
                                                    <i className="bi bi-pencil-square"></i>
                                                </button>

                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => onDelete(app.id)}
                                                    title="Delete Application"
                                                    aria-label="Delete application"
                                                >
                                                    <i className="bi bi-trash"></i>
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                    {results.length === 0 && (

                                        <tr>

                                            <td
                                                colSpan="7"
                                                className="text-center text-muted py-4"
                                            >
                                                No applications found.
                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                        {totalPages > 0 && (

                            <div className="d-flex justify-content-center align-items-center gap-3 mt-4">

                                <button
                                    className="btn btn-outline-primary"
                                    disabled={page === 0}
                                    onClick={() => setPage(page - 1)}
                                >
                                    Previous
                                </button>

                                <span>
                                    Page {page + 1} of {totalPages}
                                </span>

                                <button
                                    className="btn btn-outline-primary"
                                    disabled={page >= totalPages - 1}
                                    onClick={() => setPage(page + 1)}
                                >
                                    Next
                                </button>

                            </div>

                        )}

                    </>

                )}

            </div>

        </div>
    );
}

export default ApplicationList;