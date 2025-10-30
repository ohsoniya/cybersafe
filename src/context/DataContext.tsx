import React, { createContext, useContext, useState, useEffect } from 'react';
import { CaseReport, UserProgress } from '../types';

interface DataContextType {
  reports: CaseReport[];
  addReport: (report: Omit<CaseReport, 'id' | 'reportedAt'>) => void;
  updateReportStatus: (id: string, status: CaseReport['status'], adminNotes?: string) => void;
  userProgress: UserProgress | null;
  updateProgress: (lessonId: string, score?: number) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reports, setReports] = useState<CaseReport[]>([]);
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    const savedReports = localStorage.getItem('caseReports');
    if (savedReports) {
      setReports(JSON.parse(savedReports));
    }

    const savedProgress = localStorage.getItem('userProgress');
    if (savedProgress) {
      setUserProgress(JSON.parse(savedProgress));
    }
  }, []);

  const addReport = (reportData: Omit<CaseReport, 'id' | 'reportedAt'>) => {
    const newReport: CaseReport = {
      ...reportData,
      id: `report-${Date.now()}`,
      reportedAt: new Date().toISOString(),
    };

    const updatedReports = [...reports, newReport];
    setReports(updatedReports);
    localStorage.setItem('caseReports', JSON.stringify(updatedReports));
  };

  const updateReportStatus = (id: string, status: CaseReport['status'], adminNotes?: string) => {
    const updatedReports = reports.map(report => 
      report.id === id 
        ? { 
            ...report, 
            status, 
            adminNotes,
            resolvedAt: status === 'resolved' || status === 'closed' ? new Date().toISOString() : undefined
          }
        : report
    );
    
    setReports(updatedReports);
    localStorage.setItem('caseReports', JSON.stringify(updatedReports));
  };

  const updateProgress = (lessonId: string, score?: number) => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser.id) return;

    const progress: UserProgress = userProgress || {
      userId: currentUser.id,
      completedLessons: [],
      quizScores: {},
      lastActivity: new Date().toISOString()
    };

    if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
    }

    if (score !== undefined) {
      progress.quizScores[lessonId] = score;
    }

    progress.lastActivity = new Date().toISOString();

    setUserProgress(progress);
    localStorage.setItem('userProgress', JSON.stringify(progress));
  };

  return (
    <DataContext.Provider value={{ reports, addReport, updateReportStatus, userProgress, updateProgress }}>
      {children}
    </DataContext.Provider>
  );
};