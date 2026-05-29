import React, { useState, useEffect } from 'react';
import EmployeeForm from './EmployeeForm';

const EmployeeList = ({ token, onLogout }) => {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await fetch('/employees', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error('사원 목록을 불러오는데 실패했습니다.');
      }
      
      const data = await response.json();
      setEmployees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    
    try {
      const response = await fetch(`/employees/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) throw new Error('삭제 실패');
      
      fetchEmployees();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header glass-panel">
        <div className="header-title">
          <h2>사원 관리 시스템</h2>
        </div>
        <button onClick={onLogout} className="btn-secondary">로그아웃</button>
      </header>

      <main className="dashboard-content">
        <div className="action-bar">
          <h3>사원 목록</h3>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? '목록으로 돌아가기' : '신규 사원 등록'}
          </button>
        </div>

        {error && <div className="alert-error">{error}</div>}

        {showForm ? (
          <div className="glass-panel form-wrapper">
            <EmployeeForm 
              token={token} 
              onSuccess={() => {
                setShowForm(false);
                fetchEmployees();
              }} 
            />
          </div>
        ) : (
          <div className="table-container glass-panel">
            {loading ? (
              <div className="loading">로딩 중...</div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>사번</th>
                    <th>이름</th>
                    <th>부서</th>
                    <th>직급</th>
                    <th>작업</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="empty-state">등록된 사원이 없습니다.</td>
                    </tr>
                  ) : (
                    employees.map(emp => (
                      <tr key={emp.id}>
                        <td>{emp.empNo}</td>
                        <td>{emp.name}</td>
                        <td>{emp.department}</td>
                        <td>{emp.position}</td>
                        <td>
                          <button onClick={() => handleDelete(emp.id)} className="btn-danger btn-sm">삭제</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default EmployeeList;
