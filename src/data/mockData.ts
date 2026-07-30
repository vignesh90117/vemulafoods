export interface Student {
  studentId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  dob?: string;
  gender?: string;
  avatar?: string;
}

export interface Course {
  courseId: string;
  courseName: string;
  description: string;
  category: string;
  instructorId: string;
  instructorName: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  language: string;
  fee: number;
  startDate: string;
  endDate: string;
  availableSeats: number;
  totalSeats: number;
  image: string;
  rating: number;
  reviewsCount: number;
  syllabi: { id: string; title: string; duration: string; videoUrl?: string; pdfUrl?: string }[];
  quizzes?: { id: string; title: string; questionsCount: number }[];
  codingExercises?: { id: string; title: string; problem: string; initialCode: string }[];
}

export interface Enrollment {
  enrollmentId: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  courseId: string;
  courseName: string;
  enrollmentDate: string;
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
  amount: number;
  paymentMethod: string;
  progressPercentage: number;
  completedLessons: number;
  totalLessons: number;
  quizScores: { quizId: string; title: string; score: number; maxScore: number }[];
  assignmentMarks: { assignmentId: string; title: string; marks: number; maxMarks: number; feedback?: string }[];
  attendanceStatus?: { date: string; status: 'Present' | 'Absent' }[];
}

export interface Instructor {
  instructorId: string;
  name: string;
  email: string;
  specialization: string;
  bio: string;
  avatar: string;
  assignedCourseIds: string[];
}

export interface Payment {
  paymentId: string;
  enrollmentId: string;
  studentId: string;
  studentName: string;
  courseName: string;
  amount: number;
  baseAmount: number;
  gstAmount: number;
  discountAmount: number;
  paymentMethod: 'Credit Card' | 'Debit Card' | 'UPI' | 'Net Banking' | 'Wallet';
  paymentDate: string;
  status: 'Success' | 'Pending' | 'Failed';
  transactionRef: string;
}

export interface Certificate {
  certificateId: string;
  certificateNumber: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  issueDate: string;
  instructorName: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'info' | 'success' | 'alert';
}

export const INITIAL_INSTRUCTORS: Instructor[] = [
  {
    instructorId: 'INS-101',
    name: 'Dr. John Smith',
    email: 'john.smith@edunexus.org',
    specialization: 'Python & Data Science',
    bio: 'Ex-Google AI Researcher with 12+ years of teaching machine learning & data engineering.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    assignedCourseIds: ['C101', 'C104'],
  },
  {
    instructorId: 'INS-102',
    name: 'Sarah Jenkins',
    email: 'sarah.j@edunexus.org',
    specialization: 'Full Stack Web Development',
    bio: 'Lead Frontend Architect & open-source contributor passionate about React, Next.js and UI/UX design.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    assignedCourseIds: ['C102', 'C105'],
  },
  {
    instructorId: 'INS-103',
    name: 'Prof. Rajesh Sharma',
    email: 'rajesh.sharma@edunexus.org',
    specialization: 'Cloud & Cyber Security',
    bio: 'AWS Certified Solutions Architect & Senior Security Consultant specializing in cloud architecture.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    assignedCourseIds: ['C103', 'C106'],
  },
];

export const INITIAL_COURSES: Course[] = [
  {
    courseId: 'C101',
    courseName: 'Python Programming Masterclass',
    description: 'Master core Python from scratch to advanced object-oriented programming, data analysis with Pandas, and automation scripts.',
    category: 'Programming',
    instructorId: 'INS-101',
    instructorName: 'Dr. John Smith',
    duration: '8 Weeks',
    level: 'Beginner',
    language: 'English',
    fee: 2999,
    startDate: '2026-08-15',
    endDate: '2026-10-10',
    availableSeats: 18,
    totalSeats: 50,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviewsCount: 342,
    syllabi: [
      { id: 'L1', title: '1. Introduction to Python & Variable Setup', duration: '45 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', pdfUrl: '#pdf-notes-1' },
      { id: 'L2', title: '2. Control Structures, Loops & Functions', duration: '60 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', pdfUrl: '#pdf-notes-2' },
      { id: 'L3', title: '3. Data Structures: Lists, Tuples, Dicts & Sets', duration: '50 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', pdfUrl: '#pdf-notes-3' },
      { id: 'L4', title: '4. Object-Oriented Programming (OOP) Deep Dive', duration: '75 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', pdfUrl: '#pdf-notes-4' },
      { id: 'L5', title: '5. File I/O & Exception Handling in Production', duration: '55 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', pdfUrl: '#pdf-notes-5' },
    ],
    quizzes: [
      { id: 'Q101', title: 'Python Basics & Variables Assessment', questionsCount: 5 },
      { id: 'Q102', title: 'Functions & Data Structures Quiz', questionsCount: 5 },
    ],
    codingExercises: [
      {
        id: 'CE1',
        title: 'Exercise: Fibonacci Generator in Python',
        problem: 'Write a Python function `fibonacci(n)` that returns a list of the first `n` Fibonacci numbers.',
        initialCode: `# Write your solution below\ndef fibonacci(n):\n    if n <= 0:\n        return []\n    sequence = [0, 1]\n    while len(sequence) < n:\n        sequence.append(sequence[-1] + sequence[-2])\n    return sequence[:n]\n\n# Test call\nprint(fibonacci(10))`,
      },
    ],
  },
  {
    courseId: 'C102',
    courseName: 'Full-Stack Modern Web Development',
    description: 'Build complete web applications with React, Next.js, Node.js, Tailwind CSS, and MongoDB with real-world authentication and deployment.',
    category: 'Web Development',
    instructorId: 'INS-102',
    instructorName: 'Sarah Jenkins',
    duration: '12 Weeks',
    level: 'Intermediate',
    language: 'English',
    fee: 4999,
    startDate: '2026-08-20',
    endDate: '2026-11-15',
    availableSeats: 12,
    totalSeats: 45,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviewsCount: 289,
    syllabi: [
      { id: 'L10', title: '1. Modern JavaScript (ES6+), Async/Await & Promises', duration: '50 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'L11', title: '2. React Fundamentals & State Management', duration: '65 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'L12', title: '3. Next.js App Router Architecture & SSR', duration: '70 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'L13', title: '4. REST APIs with Node.js & Express', duration: '55 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    ],
    quizzes: [
      { id: 'Q103', title: 'React Hooks & State Quiz', questionsCount: 5 },
    ],
    codingExercises: [
      {
        id: 'CE2',
        title: 'Exercise: Array Filtering & Transformation in JS',
        problem: 'Filter an array of numbers to return only even squares.',
        initialCode: `// Write your JavaScript function\nfunction getEvenSquares(numbers) {\n  return numbers.filter(n => n % 2 === 0).map(n => n * n);\n}\n\nconsole.log(getEvenSquares([1, 2, 3, 4, 5, 6]));`,
      },
    ],
  },
  {
    courseId: 'C103',
    courseName: 'AWS Cloud Architect Certification Prep',
    description: 'Comprehensive preparation for AWS Certified Solutions Architect Associate (SAA-C03) covering EC2, S3, RDS, Lambda, VPC & Security.',
    category: 'Cloud & Security',
    instructorId: 'INS-103',
    instructorName: 'Prof. Rajesh Sharma',
    duration: '10 Weeks',
    level: 'Advanced',
    language: 'English',
    fee: 5999,
    startDate: '2026-09-01',
    endDate: '2026-11-10',
    availableSeats: 25,
    totalSeats: 60,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    rating: 4.95,
    reviewsCount: 412,
    syllabi: [
      { id: 'L20', title: '1. Cloud Computing Foundations & AWS Global Infra', duration: '40 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'L21', title: '2. Elastic Compute Cloud (EC2) & Auto Scaling', duration: '60 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    ],
    quizzes: [
      { id: 'Q104', title: 'AWS Cloud Security & IAM Exam Prep', questionsCount: 5 },
    ],
  },
  {
    courseId: 'C104',
    courseName: 'Data Science & Machine Learning Bootcamp',
    description: 'Learn NumPy, Pandas, Matplotlib, Scikit-Learn, and Deep Learning with TensorFlow to solve real-world data engineering challenges.',
    category: 'Data Science',
    instructorId: 'INS-101',
    instructorName: 'Dr. John Smith',
    duration: '14 Weeks',
    level: 'Intermediate',
    language: 'English',
    fee: 6499,
    startDate: '2026-08-25',
    endDate: '2026-12-05',
    availableSeats: 9,
    totalSeats: 40,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    rating: 4.85,
    reviewsCount: 198,
    syllabi: [
      { id: 'L30', title: '1. Data Wrangling & Analysis with Pandas', duration: '65 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    ],
  },
  {
    courseId: 'C105',
    courseName: 'UI/UX Design Systems & Figma Mastery',
    description: 'Design beautiful, accessible modern user interfaces and interactive prototypes using Figma, wireframing, and design token architectures.',
    category: 'Design',
    instructorId: 'INS-102',
    instructorName: 'Sarah Jenkins',
    duration: '6 Weeks',
    level: 'Beginner',
    language: 'English',
    fee: 3499,
    startDate: '2026-09-05',
    endDate: '2026-10-17',
    availableSeats: 30,
    totalSeats: 50,
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviewsCount: 154,
    syllabi: [
      { id: 'L40', title: '1. Fundamentals of User Experience & Wireframing', duration: '45 mins', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    ],
  },
];

export const INITIAL_STUDENTS: Student[] = [
  {
    studentId: 'STU-2026-1001',
    name: 'Vignesh Kumar',
    email: 'vignesh@example.com',
    phone: '+91 98765 43210',
    address: '12-A, Cyber Hills, Tech City, Hyderabad, TG',
    dob: '1998-04-14',
    gender: 'Male',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
  },
  {
    studentId: 'STU-2026-1002',
    name: 'Ananya Roy',
    email: 'ananya@example.com',
    phone: '+91 91234 56789',
    address: '45 Green Avenue, Indiranagar, Bengaluru, KA',
    dob: '2000-09-22',
    gender: 'Female',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
  },
];

export const INITIAL_ENROLLMENTS: Enrollment[] = [
  {
    enrollmentId: 'ENR-2026-9001',
    studentId: 'STU-2026-1001',
    studentName: 'Vignesh Kumar',
    studentEmail: 'vignesh@example.com',
    courseId: 'C101',
    courseName: 'Python Programming Masterclass',
    enrollmentDate: '2026-07-28',
    paymentStatus: 'Paid',
    amount: 3538, // 2999 + GST - discount
    paymentMethod: 'UPI',
    progressPercentage: 100,
    completedLessons: 5,
    totalLessons: 5,
    quizScores: [
      { quizId: 'Q101', title: 'Python Basics & Variables Assessment', score: 5, maxScore: 5 },
      { quizId: 'Q102', title: 'Functions & Data Structures Quiz', score: 4, maxScore: 5 },
    ],
    assignmentMarks: [
      { assignmentId: 'A1', title: 'OOP Bank Account Class Implementation', marks: 95, maxMarks: 100, feedback: 'Excellent architecture and clean code structure!' },
    ],
    attendanceStatus: [
      { date: '2026-07-28', status: 'Present' },
      { date: '2026-07-29', status: 'Present' },
    ],
  },
  {
    enrollmentId: 'ENR-2026-9002',
    studentId: 'STU-2026-1001',
    studentName: 'Vignesh Kumar',
    studentEmail: 'vignesh@example.com',
    courseId: 'C102',
    courseName: 'Full-Stack Modern Web Development',
    enrollmentDate: '2026-07-29',
    paymentStatus: 'Paid',
    amount: 4719,
    paymentMethod: 'Credit Card',
    progressPercentage: 50,
    completedLessons: 2,
    totalLessons: 4,
    quizScores: [
      { quizId: 'Q103', title: 'React Hooks & State Quiz', score: 4, maxScore: 5 },
    ],
    assignmentMarks: [],
  },
];

export const INITIAL_PAYMENTS: Payment[] = [
  {
    paymentId: 'PAY-2026-5001',
    enrollmentId: 'ENR-2026-9001',
    studentId: 'STU-2026-1001',
    studentName: 'Vignesh Kumar',
    courseName: 'Python Programming Masterclass',
    amount: 3538,
    baseAmount: 2999,
    gstAmount: 539,
    discountAmount: 0,
    paymentMethod: 'UPI',
    paymentDate: '2026-07-28',
    status: 'Success',
    transactionRef: 'TXN_UPI_884920194',
  },
  {
    paymentId: 'PAY-2026-5002',
    enrollmentId: 'ENR-2026-9002',
    studentId: 'STU-2026-1001',
    studentName: 'Vignesh Kumar',
    courseName: 'Full-Stack Modern Web Development',
    amount: 4719,
    baseAmount: 4999,
    gstAmount: 720,
    discountAmount: 1000,
    paymentMethod: 'Credit Card',
    paymentDate: '2026-07-29',
    status: 'Success',
    transactionRef: 'TXN_CC_991823712',
  },
];

export const INITIAL_CERTIFICATES: Certificate[] = [
  {
    certificateId: 'CERT-2026-7001',
    certificateNumber: 'NEXUS-PYTHON-2026-881',
    studentId: 'STU-2026-1001',
    studentName: 'Vignesh Kumar',
    courseId: 'C101',
    courseName: 'Python Programming Masterclass',
    issueDate: '2026-07-29',
    instructorName: 'Dr. John Smith',
  },
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'NOTIF-1',
    title: '🎉 Certificate Unlocked!',
    message: 'Congratulations! You completed Python Programming Masterclass and your certificate is ready to download.',
    date: '2026-07-29',
    read: false,
    type: 'success',
  },
  {
    id: 'NOTIF-2',
    title: '📚 Welcome to Full-Stack Web Development',
    message: 'Your enrollment in C102 was confirmed. Check your dashboard for live class links.',
    date: '2026-07-29',
    read: true,
    type: 'info',
  },
];
