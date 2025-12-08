import type { GradeAnswerSheetOutput } from "@/ai/flows/grade-answer-sheets";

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
    grade: string; // This is the overallGrade from the AI output
    feedback: string; // This is the overallReasoning from the AI output
    fullReport?: GradeAnswerSheetOutput; // The entire AI evaluation result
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
    totalUsers: 8,
    teachers: 2,
    students: 5,
    assessmentsGraded: 25,
};

export const users: User[] = [
    { id: '1', name: 'Abinas V', email: 'e.reed@university.edu', role: 'Teacher', status: 'Active' },
    { id: '2', name: 'Vinutha Naik', email: 'v.naik@student.edu', role: 'Student', status: 'Active' },
    { id: '3', name: 'Maria Garcia', email: 'm.garcia@student.edu', role: 'Student', status: 'Active' },
    { id: '4', name: 'Mr. Alan Turing', email: 'a.turing@university.edu', role: 'Teacher', status: 'Active' },
    { id: '5', name: 'Chen Wei', email: 'c.wei@student.edu', role: 'Student', status: 'Inactive' },
    { id: '6', name: 'Fatima Al-Fassi', email: 'f.alfassi@student.edu', role: 'Student', status: 'Active' },
    { id: '7', name: 'Admin User', email: 'admin@example.com', role: 'Admin', status: 'Active' },
    { id: '8', name: 'Sam Wilson', email: 's.wilson@student.edu', role: 'Student', status: 'Active' },
];

export const studentProfile = {
    name: 'Vinutha Naik',
    email: 'v.naik@student.edu'
};

export const teacherProfile = {
    name: 'Abinas V',
    email: 'e.reed@university.edu'
};

export let gradedAssignments: GradedAssignment[] = [
    { id: 'ga1', studentName: 'Vinutha Naik', assignmentName: 'Thermodynamics Mid-term', subject: 'Mechanical Eng.', date: '2023-10-15', grade: 'A-', feedback: 'Excellent work on the second law analysis.' },
    { id: 'ga2', studentName: 'Maria Garcia', assignmentName: 'Circuit Analysis Quiz', subject: 'Electrical Eng.', date: '2023-10-12', grade: 'B+', feedback: 'Good understanding of Thevenin\'s theorem.' },
    { id: 'ga3', studentName: 'Chen Wei', assignmentName: 'Concrete Mix Design', subject: 'Civil Eng.', date: '2023-10-10', grade: 'A', feedback: 'Very well-researched and calculated mix proportions.' },
    { id: 'ga4', studentName: 'Vinutha Naik', assignmentName: 'Lab Report 3', subject: 'Fluid Mechanics', date: '2023-10-09', grade: 'C+', feedback: 'Bernoulli equation applications need more clarity.' },
    { id: 'ga5', studentName: 'Fatima Al-Fassi', assignmentName: 'Data Structures Assignment', subject: 'Computer Science', date: '2023-10-05', grade: 'B', feedback: 'Strong algorithm implementation, but needs better complexity analysis.' },
    { id: 'ga6', studentName: 'Vinutha Naik', assignmentName: 'Quantum Physics Intro', subject: 'Physics', date: '2023-10-02', grade: 'A', feedback: 'Great job.' },
];

// Function to add a new graded assignment to the list
export const addGradedAssignment = (assignment: GradedAssignment) => {
    gradedAssignments.unshift(assignment);
};

export const learningPath: LearningPathItem[] = [
    { name: 'Quantum Computing', status: 'completed' },
    { name: 'Machine Learning', status: 'completed' },
    { name: 'Deep Learning', status: 'current' },
    { name: 'Reinforcement Learning', status: 'upcoming' },
    { name: 'AI Ethics', status: 'upcoming' },
];

export const referenceMaterials: ReferenceMaterial[] = [
    {
        id: 'ref1',
        subject: 'Mechanical Engineering',
        grade: 'Year 2',
        textbookContent: 'Fundamentals of Thermodynamics textbook content.',
        questionPaperContent: 'Thermodynamics mid-term question paper.'
    },
    {
        id: 'ref2',
        subject: 'Electrical Engineering',
        grade: 'Year 2',
        textbookContent: 'Electric Circuits textbook content.',
        questionPaperContent: 'Circuit Analysis I question paper.'
    },
    {
        id: 'ref3',
        subject: 'Civil Engineering',
        grade: 'Year 3',
        textbookContent: 'Design of Concrete Structures textbook content.',
        questionPaperContent: 'Concrete Technology question paper.'
    },
    {
        id: 'ref4',
        subject: 'Computer Science',
        grade: 'Year 2',
        textbookContent: 'Data Structures and Algorithms textbook content.',
        questionPaperContent: 'Data Structures final exam paper.'
    },
    {
        id: 'ref5',
        subject: 'Fluid Mechanics',
        grade: 'Year 2',
        textbookContent: 'Fundamentals of Fluid Mechanics textbook content.',
        questionPaperContent: 'Fluid Mechanics Quiz 2 paper.'
    },
];

export const studentBadges = [
    { name: 'Perfect Score', description: 'Achieved a 100% score on an assignment.', icon: 'Target' },
    { name: 'Top Performer', description: 'Ranked in the top 10% of the class.', icon: 'Award' },
    { name: 'Consistent Learner', description: 'Completed 5 assignments in a row.', icon: 'TrendingUp' },
    { name: 'Quick Finisher', description: 'Submitted an assignment 2 days early.', icon: 'Rocket' },
    { name: 'Subject Pro', description: 'Achieved A grade in 3 consecutive assignments.', icon: 'Trophy' },
    { name: 'First Submission', description: 'You submitted your first assignment!', icon: 'Sparkles' },
    { name: 'Quiz Master', description: 'Scored over 80% on a topic quiz.', icon: 'BrainCircuit' },
    { name: 'Weekend Warrior', description: 'Completed an assignment over the weekend.', icon: 'CalendarCheck' },
    { name: 'Curious Mind', description: 'Asked 10+ questions to the AI Study Buddy.', icon: 'HelpCircle' },
];
