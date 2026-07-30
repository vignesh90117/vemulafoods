'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Student,
  Course,
  Enrollment,
  Instructor,
  Payment,
  Certificate,
  Notification,
  INITIAL_STUDENTS,
  INITIAL_COURSES,
  INITIAL_ENROLLMENTS,
  INITIAL_INSTRUCTORS,
  INITIAL_PAYMENTS,
  INITIAL_CERTIFICATES,
  INITIAL_NOTIFICATIONS,
} from '@/data/mockData';

export type UserRole = 'Guest' | 'Student' | 'Instructor' | 'Admin';

interface CourseContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  currentStudent: Student | null;
  currentInstructor: Instructor | null;
  students: Student[];
  courses: Course[];
  enrollments: Enrollment[];
  instructors: Instructor[];
  payments: Payment[];
  certificates: Certificate[];
  notifications: Notification[];
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalMode: 'login' | 'register';
  setAuthModalMode: (mode: 'login' | 'register') => void;
  
  // Actions
  loginStudent: (email: string) => boolean;
  registerStudent: (studentData: Omit<Student, 'studentId'> & { password?: string }) => Student;
  logout: () => void;
  enrollInCourse: (courseId: string, paymentMethod: string, appliedCoupon?: string) => { enrollment: Enrollment; payment: Payment };
  updateLessonProgress: (courseId: string, lessonId: string) => void;
  submitQuizScore: (courseId: string, quizId: string, quizTitle: string, score: number, maxScore: number) => void;
  submitAssignment: (courseId: string, assignmentTitle: string) => void;
  gradeStudentAssignment: (enrollmentId: string, assignmentId: string, marks: number, feedback: string) => void;
  markAttendance: (enrollmentId: string, date: string, status: 'Present' | 'Absent') => void;
  addCourse: (course: Omit<Course, 'courseId' | 'rating' | 'reviewsCount'>) => Course;
  editCourse: (courseId: string, updatedCourse: Partial<Course>) => void;
  deleteCourse: (courseId: string) => void;
  addInstructor: (instructor: Omit<Instructor, 'instructorId'>) => Instructor;
  approveEnrollment: (enrollmentId: string) => void;
  sendSystemNotification: (title: string, message: string, type?: 'info' | 'success' | 'alert') => void;
  getCertificateForCourse: (studentId: string, courseId: string) => Certificate | undefined;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export const CourseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('Student');
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(INITIAL_ENROLLMENTS);
  const [instructors, setInstructors] = useState<Instructor[]>(INITIAL_INSTRUCTORS);
  const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS);
  const [certificates, setCertificates] = useState<Certificate[]>(INITIAL_CERTIFICATES);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  
  const [currentStudent, setCurrentStudent] = useState<Student | null>(INITIAL_STUDENTS[0]);
  const [currentInstructor, setCurrentInstructor] = useState<Instructor | null>(INITIAL_INSTRUCTORS[0]);
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  // Load from localStorage on client side
  useEffect(() => {
    try {
      const savedStudents = localStorage.getItem('nexus_students');
      if (savedStudents) setStudents(JSON.parse(savedStudents));
      const savedEnrollments = localStorage.getItem('nexus_enrollments');
      if (savedEnrollments) setEnrollments(JSON.parse(savedEnrollments));
      const savedPayments = localStorage.getItem('nexus_payments');
      if (savedPayments) setPayments(JSON.parse(savedPayments));
      const savedCourses = localStorage.getItem('nexus_courses');
      if (savedCourses) setCourses(JSON.parse(savedCourses));
      const savedCerts = localStorage.getItem('nexus_certs');
      if (savedCerts) setCertificates(JSON.parse(savedCerts));
    } catch (e) {
      console.error('Failed to parse saved state from localStorage', e);
    }
  }, []);

  // Save to localStorage when updated
  useEffect(() => {
    try {
      localStorage.setItem('nexus_students', JSON.stringify(students));
      localStorage.setItem('nexus_enrollments', JSON.stringify(enrollments));
      localStorage.setItem('nexus_payments', JSON.stringify(payments));
      localStorage.setItem('nexus_courses', JSON.stringify(courses));
      localStorage.setItem('nexus_certs', JSON.stringify(certificates));
    } catch (e) {
      console.error('Failed to sync state to localStorage', e);
    }
  }, [students, enrollments, payments, courses, certificates]);

  const loginStudent = (email: string): boolean => {
    const found = students.find((s) => s.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentStudent(found);
      setRole('Student');
      return true;
    }
    // Fallback: create mock session for any login
    const newStud: Student = {
      studentId: `STU-${Date.now().toString().slice(-4)}`,
      name: email.split('@')[0].toUpperCase(),
      email: email,
      phone: '+91 98765 00000',
      address: 'Hyderabad, TG, India',
    };
    setStudents((prev) => [...prev, newStud]);
    setCurrentStudent(newStud);
    setRole('Student');
    return true;
  };

  const registerStudent = (studentData: Omit<Student, 'studentId'> & { password?: string }): Student => {
    const newId = `STU-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newStudent: Student = {
      studentId: newId,
      name: studentData.name,
      email: studentData.email,
      phone: studentData.phone,
      address: studentData.address || 'Hyderabad, TG',
      dob: studentData.dob,
      gender: studentData.gender,
      avatar: `https://images.unsplash.com/photo-${1535713875002 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&q=80&w=200`,
    };

    setStudents((prev) => [newStudent, ...prev]);
    setCurrentStudent(newStudent);
    setRole('Student');

    // System welcome notification
    setNotifications((prev) => [
      {
        id: `NOTIF-${Date.now()}`,
        title: '🎉 Welcome to EduNexus!',
        message: `Hello ${newStudent.name}, your student account (${newStudent.studentId}) was created successfully.`,
        date: new Date().toISOString().split('T')[0],
        read: false,
        type: 'success',
      },
      ...prev,
    ]);

    return newStudent;
  };

  const logout = () => {
    setRole('Guest');
  };

  const enrollInCourse = (courseId: string, paymentMethod: string, appliedCoupon?: string) => {
    const targetCourse = courses.find((c) => c.courseId === courseId);
    if (!targetCourse) throw new Error('Course not found');

    const activeStudent = currentStudent || students[0];
    const discount = appliedCoupon === 'SKILL20' ? Math.round(targetCourse.fee * 0.2) : 0;
    const baseAmount = targetCourse.fee - discount;
    const gstAmount = Math.round(baseAmount * 0.18);
    const totalAmount = baseAmount + gstAmount;

    const newEnrollmentId = `ENR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPaymentId = `PAY-2026-${Math.floor(5000 + Math.random() * 9000)}`;
    const today = new Date().toISOString().split('T')[0];

    const newEnrollment: Enrollment = {
      enrollmentId: newEnrollmentId,
      studentId: activeStudent.studentId,
      studentName: activeStudent.name,
      studentEmail: activeStudent.email,
      courseId: targetCourse.courseId,
      courseName: targetCourse.courseName,
      enrollmentDate: today,
      paymentStatus: 'Paid',
      amount: totalAmount,
      paymentMethod: paymentMethod,
      progressPercentage: 0,
      completedLessons: 0,
      totalLessons: targetCourse.syllabi.length || 5,
      quizScores: [],
      assignmentMarks: [],
      attendanceStatus: [{ date: today, status: 'Present' }],
    };

    const newPayment: Payment = {
      paymentId: newPaymentId,
      enrollmentId: newEnrollmentId,
      studentId: activeStudent.studentId,
      studentName: activeStudent.name,
      courseName: targetCourse.courseName,
      amount: totalAmount,
      baseAmount: targetCourse.fee,
      gstAmount: gstAmount,
      discountAmount: discount,
      paymentMethod: paymentMethod as any,
      paymentDate: today,
      status: 'Success',
      transactionRef: `TXN_${paymentMethod.replace(/\s+/g, '_').toUpperCase()}_${Math.floor(100000000 + Math.random() * 900000000)}`,
    };

    setEnrollments((prev) => [newEnrollment, ...prev]);
    setPayments((prev) => [newPayment, ...prev]);

    // Decrease available seats
    setCourses((prev) =>
      prev.map((c) =>
        c.courseId === courseId ? { ...c, availableSeats: Math.max(0, c.availableSeats - 1) } : c
      )
    );

    // Notify student
    setNotifications((prev) => [
      {
        id: `NOTIF-${Date.now()}`,
        title: '✅ Enrollment Confirmed!',
        message: `You have successfully enrolled in ${targetCourse.courseName}. Enrollment ID: ${newEnrollmentId}`,
        date: today,
        read: false,
        type: 'success',
      },
      ...prev,
    ]);

    return { enrollment: newEnrollment, payment: newPayment };
  };

  const updateLessonProgress = (courseId: string, lessonId: string) => {
    const studentId = currentStudent?.studentId || 'STU-2026-1001';
    setEnrollments((prev) =>
      prev.map((enr) => {
        if (enr.courseId === courseId && enr.studentId === studentId) {
          const newCompleted = Math.min(enr.totalLessons, enr.completedLessons + 1);
          const newProgress = Math.round((newCompleted / enr.totalLessons) * 100);

          // If reached 100%, generate certificate!
          if (newProgress === 100 && enr.progressPercentage < 100) {
            const certId = `CERT-2026-${Math.floor(7000 + Math.random() * 2000)}`;
            const courseObj = courses.find((c) => c.courseId === courseId);
            const newCert: Certificate = {
              certificateId: certId,
              certificateNumber: `NEXUS-${courseId}-2026-${Math.floor(100 + Math.random() * 900)}`,
              studentId: enr.studentId,
              studentName: enr.studentName,
              courseId: enr.courseId,
              courseName: enr.courseName,
              issueDate: new Date().toISOString().split('T')[0],
              instructorName: courseObj?.instructorName || 'Dr. John Smith',
            };
            setCertificates((cPrev) => [newCert, ...cPrev]);

            setNotifications((nPrev) => [
              {
                id: `NOTIF-${Date.now()}`,
                title: '🎓 Certificate Earned!',
                message: `Congratulations! You have completed 100% of ${enr.courseName}. Your certificate is ready!`,
                date: new Date().toISOString().split('T')[0],
                read: false,
                type: 'success',
              },
              ...nPrev,
            ]);
          }

          return {
            ...enr,
            completedLessons: newCompleted,
            progressPercentage: newProgress,
          };
        }
        return enr;
      })
    );
  };

  const submitQuizScore = (courseId: string, quizId: string, quizTitle: string, score: number, maxScore: number) => {
    const studentId = currentStudent?.studentId || 'STU-2026-1001';
    setEnrollments((prev) =>
      prev.map((enr) => {
        if (enr.courseId === courseId && enr.studentId === studentId) {
          const existing = enr.quizScores.filter((q) => q.quizId !== quizId);
          return {
            ...enr,
            quizScores: [...existing, { quizId, title: quizTitle, score, maxScore }],
          };
        }
        return enr;
      })
    );
  };

  const submitAssignment = (courseId: string, assignmentTitle: string) => {
    const studentId = currentStudent?.studentId || 'STU-2026-1001';
    setEnrollments((prev) =>
      prev.map((enr) => {
        if (enr.courseId === courseId && enr.studentId === studentId) {
          const newAssign = {
            assignmentId: `A-${Date.now()}`,
            title: assignmentTitle,
            marks: 88, // auto evaluated default
            maxMarks: 100,
            feedback: 'Submitted successfully. Reviewed by Instructor.',
          };
          return {
            ...enr,
            assignmentMarks: [...enr.assignmentMarks, newAssign],
          };
        }
        return enr;
      })
    );
  };

  const gradeStudentAssignment = (enrollmentId: string, assignmentId: string, marks: number, feedback: string) => {
    setEnrollments((prev) =>
      prev.map((enr) => {
        if (enr.enrollmentId === enrollmentId) {
          return {
            ...enr,
            assignmentMarks: enr.assignmentMarks.map((a) =>
              a.assignmentId === assignmentId ? { ...a, marks, feedback } : a
            ),
          };
        }
        return enr;
      })
    );
  };

  const markAttendance = (enrollmentId: string, date: string, status: 'Present' | 'Absent') => {
    setEnrollments((prev) =>
      prev.map((enr) => {
        if (enr.enrollmentId === enrollmentId) {
          const existing = (enr.attendanceStatus || []).filter((a) => a.date !== date);
          return {
            ...enr,
            attendanceStatus: [...existing, { date, status }],
          };
        }
        return enr;
      })
    );
  };

  const addCourse = (courseData: Omit<Course, 'courseId' | 'rating' | 'reviewsCount'>): Course => {
    const newId = `C${Math.floor(100 + Math.random() * 900)}`;
    const newCourse: Course = {
      ...courseData,
      courseId: newId,
      rating: 5.0,
      reviewsCount: 1,
    };
    setCourses((prev) => [newCourse, ...prev]);
    return newCourse;
  };

  const editCourse = (courseId: string, updatedCourse: Partial<Course>) => {
    setCourses((prev) => prev.map((c) => (c.courseId === courseId ? { ...c, ...updatedCourse } : c)));
  };

  const deleteCourse = (courseId: string) => {
    setCourses((prev) => prev.filter((c) => c.courseId !== courseId));
  };

  const addInstructor = (instData: Omit<Instructor, 'instructorId'>): Instructor => {
    const newId = `INS-${Math.floor(200 + Math.random() * 800)}`;
    const newInst: Instructor = {
      ...instData,
      instructorId: newId,
    };
    setInstructors((prev) => [newInst, ...prev]);
    return newInst;
  };

  const approveEnrollment = (enrollmentId: string) => {
    setEnrollments((prev) =>
      prev.map((enr) => (enr.enrollmentId === enrollmentId ? { ...enr, paymentStatus: 'Paid' } : enr))
    );
  };

  const sendSystemNotification = (title: string, message: string, type: 'info' | 'success' | 'alert' = 'info') => {
    setNotifications((prev) => [
      {
        id: `NOTIF-${Date.now()}`,
        title,
        message,
        date: new Date().toISOString().split('T')[0],
        read: false,
        type,
      },
      ...prev,
    ]);
  };

  const getCertificateForCourse = (studentId: string, courseId: string) => {
    return certificates.find((c) => c.studentId === studentId && c.courseId === courseId);
  };

  return (
    <CourseContext.Provider
      value={{
        role,
        setRole,
        currentStudent,
        currentInstructor,
        students,
        courses,
        enrollments,
        instructors,
        payments,
        certificates,
        notifications,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        loginStudent,
        registerStudent,
        logout,
        enrollInCourse,
        updateLessonProgress,
        submitQuizScore,
        submitAssignment,
        gradeStudentAssignment,
        markAttendance,
        addCourse,
        editCourse,
        deleteCourse,
        addInstructor,
        approveEnrollment,
        sendSystemNotification,
        getCertificateForCourse,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const useCourseContext = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourseContext must be used within a CourseProvider');
  }
  return context;
};
