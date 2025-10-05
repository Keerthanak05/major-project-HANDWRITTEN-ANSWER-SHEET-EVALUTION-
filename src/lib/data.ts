export type User = {
    id: string;
    name: string;
    email: string;
    role: 'Teacher' | 'Student' | 'Admin';
    status: 'Active' | 'Inactive';
};

export type GradedAssignment = {
    id: string;
    studentName: string;
    assignmentName: string;
    subject: string;
    date: string;
    grade: string;
    feedback: string;
};

export type LearningPathItem = {
    name: string;
    status: 'completed' | 'current' | 'upcoming';
};

export type ReferenceMaterial = {
    id: string;
    subject: string;
    grade: string;
    textbookContent: string;
    questionPaperContent: string;
};

export const adminStats = {
    totalUsers: 156,
    teachers: 24,
    students: 132,
    assessmentsGraded: 1245,
};

export const users: User[] = [
    { id: '1', name: 'Dr. Evelyn Reed', email: 'e.reed@university.edu', role: 'Teacher', status: 'Active' },
    { id: '2', name: 'John Smith', email: 'j.smith@student.edu', role: 'Student', status: 'Active' },
    { id: '3', name: 'Maria Garcia', email: 'm.garcia@student.edu', role: 'Student', status: 'Active' },
    { id: '4', name: 'Mr. Alan Turing', email: 'a.turing@university.edu', role: 'Teacher', status: 'Active' },
    { id: '5', name: 'Chen Wei', email: 'c.wei@student.edu', role: 'Student', status: 'Inactive' },
    { id: '6', name: 'Fatima Al-Fassi', email: 'f.alfassi@student.edu', role: 'Student', status: 'Active' },
];

export const studentProfile = {
    name: 'John Smith',
    email: 'j.smith@student.edu'
};

export const teacherProfile = {
    name: 'Abinas V',
    email: 'e.reed@university.edu'
};

export const gradedAssignments: GradedAssignment[] = [
    { id: 'ga1', studentName: 'John Smith', assignmentName: 'Algebra Mid-term', subject: 'Mathematics', date: '2023-10-15', grade: 'A-', feedback: 'Excellent work on quadratic equations.' },
    { id: 'ga2', studentName: 'Maria Garcia', assignmentName: 'Cell Biology Quiz', subject: 'Biology', date: '2023-10-12', grade: 'B+', feedback: 'Good understanding of mitosis.' },
    { id: 'ga3', studentName: 'Chen Wei', assignmentName: 'World War II Essay', subject: 'History', date: '2023-10-10', grade: 'A', feedback: 'Very well-researched and argued.' },
    { id: 'ga4', studentName: 'John Smith', assignmentName: 'Lab Report 3', subject: 'Chemistry', date: '2023-10-09', grade: 'C+', feedback: 'Calculations need to be more precise.' },
    { id: 'ga5', studentName: 'Fatima Al-Fassi', assignmentName: 'Literary Analysis', subject: 'English', date: '2023-10-05', grade: 'B', feedback: 'Strong thesis, but needs more textual evidence.' },
];

export const learningPath: LearningPathItem[] = [
    { name: 'Algebra Basics', status: 'completed' },
    { name: 'Linear Equations', status: 'completed' },
    { name: 'Quadratic Functions', status: 'current' },
    { name: 'Polynomials', status: 'upcoming' },
    { name: 'Calculus Intro', status: 'upcoming' },
];

export const referenceMaterials: ReferenceMaterial[] = [
    {
        id: 'ref1',
        subject: 'Physics',
        grade: '10',
        textbookContent: 'This is the content of the Physics Grade 10 textbook.',
        questionPaperContent: 'This is the Physics Grade 10 question paper.'
    },
    {
        id: 'ref2',
        subject: 'Mathematics',
        grade: '8',
        textbookContent: 'This is the content of the Mathematics Grade 8 textbook.',
        questionPaperContent: 'This is the Mathematics Grade 8 question paper.'
    },
    {
        id: 'ref3',
        subject: 'Biology',
        grade: '9',
        textbookContent: 'This is the content of the Biology Grade 9 textbook.',
        questionPaperContent: 'This is the Biology Grade 9 question paper.'
    },
    {
        id: 'ref4',
        subject: 'History',
        grade: '10',
        textbookContent: 'This is the content of the History Grade 10 textbook.',
        questionPaperContent: 'This is the History Grade 10 question paper.'
    },
    {
        id: 'ref5',
        subject: 'Chemistry',
        grade: '11',
        textbookContent: 'This is the content of the Chemistry Grade 11 textbook.',
        questionPaperContent: 'This is the Chemistry Grade 11 question paper.'
    },
    {
        id: 'ref6',
        subject: 'English',
        grade: '10',
        textbookContent: 'This is the content of the English Grade 10 textbook.',
        questionPaperContent: 'This is the English Grade 10 question paper.'
    }
];
