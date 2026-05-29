import React, { useState } from 'react';

const EmployeeForm = ({ token, onSuccess }) => {
  const [formData, setFormData] = useState({
    empNo: '',
    name: '',
    department: '',
    position: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/employees', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || '사원 등록에 실패했습니다.');
      }

      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="employee-form-container">
      <h3>신규 사원 등록</h3>
      {error && <div className="alert-error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="employee-form">
        <div className="form-group">
          <label htmlFor="empNo">사번</label>
          <input
            type="text"
            id="empNo"
            name="empNo"
            value={formData.empNo}
            onChange={handleChange}
            placeholder="예: EMP001"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="name">이름</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="이름 입력"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="department">부서</label>
          <input
            type="text"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="예: 개발팀"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="position">직급</label>
          <input
            type="text"
            id="position"
            name="position"
            value={formData.position}
            onChange={handleChange}
            placeholder="예: 대리"
            required
          />
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? '등록 중...' : '사원 등록'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
