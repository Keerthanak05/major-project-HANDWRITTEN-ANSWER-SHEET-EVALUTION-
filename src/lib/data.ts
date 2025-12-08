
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
    { id: '1', name: 'Abinas V', email: 'abinas.v@university.edu', role: 'Teacher', status: 'Active' },
    { id: '2', name: 'Safmina', email: 'safmina.s@university.edu', role: 'Teacher', status: 'Active' },
    { id: '3', name: 'Vinutha Naik', email: 'vinutha.naik@student.edu', role: 'Student', status: 'Active' },
    { id: '4', name: 'Simrah', email: 'simrah@student.edu', role: 'Student', status: 'Active' },
    { id: '5', name: 'Keerthana', email: 'keerthana@student.edu', role: 'Student', status: 'Active' },
    { id: '6', name: 'Chaya', email: 'chaya@student.edu', role: 'Student', status: 'Inactive' },
    { id: '7', name: 'Keerthana', email: 'kirthipk5@gmail.com', role: 'Admin', status: 'Active' },
    { id: '8', name: 'Sam Wilson', email: 's.wilson@student.edu', role: 'Student', status: 'Active' },
];

export const studentProfile = {
    name: 'Vinutha Naik',
    email: 'vinutha.naik@student.edu'
};

export const teacherProfile = {
    name: 'Abinas V',
    email: 'abinas.v@university.edu'
};

export let gradedAssignments: GradedAssignment[] = [
    { 
        id: 'ga1', 
        studentName: 'Vinutha Naik', 
        assignmentName: 'Thermodynamics Mid-term', 
        subject: 'Mechanical Eng.', 
        date: '2023-10-15', 
        grade: 'A-', 
        feedback: 'Excellent work on the second law analysis and good problem-solving skills shown. Some minor calculation errors were noted in question 3.',
        fullReport: {
            overallGrade: 'A-',
            overallReasoning: 'The student demonstrates a strong grasp of thermodynamic principles, especially the second law. Most calculations were accurate, but minor errors in the final question prevented a higher grade. Overall, an excellent submission.',
            extractedText: 'Q1: The first law of thermodynamics is about energy conservation... Q2: The efficiency of the Carnot cycle is calculated as... Q3: For the isothermal process, the work done is...',
            questionByQuestionBreakdown: [
                { question: 'State the First Law of Thermodynamics.', score: '10/10', extractedAnswer: 'The first law of thermodynamics is about energy conservation.', feedback: 'Correct and concise. Excellent.'},
                { question: 'Calculate the efficiency of a Carnot engine.', score: '9/10', extractedAnswer: 'The efficiency of the Carnot cycle is calculated as 1 - (T_cold / T_hot).', feedback: 'Correct formula, but the final numerical answer had a small calculation slip.'},
                { question: 'Derive the work done in an isothermal process.', score: '8/10', extractedAnswer: 'W = nRT * ln(V2/V1)', feedback: 'The derivation was mostly correct, but missed a key step in explaining the integration limits.'}
            ]
        }
    },
    { 
        id: 'ga2', 
        studentName: 'Simrah', 
        assignmentName: 'Circuit Analysis Quiz', 
        subject: 'Electrical Eng.', 
        date: '2023-10-12', 
        grade: 'B+', 
        feedback: 'Good understanding of Thevenin\'s theorem and nodal analysis. The section on mesh analysis could be stronger.',
        fullReport: {
            overallGrade: 'B+',
            overallReasoning: 'The student shows a solid understanding of core circuit analysis techniques like Thevenin\'s theorem. Her application of nodal analysis was also strong. The primary area for improvement is in mesh analysis, where the setup of loop equations was inconsistent.',
            extractedText: 'For Q1, using Thevenin theorem, Vth is 5V and Rth is 2 Ohms. For Q2, the node voltages are V1=3V, V2=8V.',
            questionByQuestionBreakdown: [
                { question: 'Find the Thevenin equivalent circuit.', score: '9/10', extractedAnswer: 'Vth is 5V and Rth is 2 Ohms.', feedback: 'Excellent. The values are correct and the method was shown clearly.'},
                { question: 'Solve for node voltages using nodal analysis.', score: '8/10', extractedAnswer: 'The node voltages are V1=3V, V2=8V.', feedback: 'V1 is correct, but there was a sign error in the equation for V2, leading to an incorrect result for that node.'},
                { question: 'Use Mesh analysis to find loop currents.', score: '6/10', extractedAnswer: 'The loop currents are I1 = 2A, I2 = -1A', feedback: 'The setup for loop 1 was correct, but the KVL equation for loop 2 was incorrect, impacting the final result.'}
            ]
        }
    },
    { 
        id: 'ga3', 
        studentName: 'Keerthana', 
        assignmentName: 'Concrete Mix Design', 
        subject: 'Civil Eng.', 
        date: '2023-10-10', grade: 'A', 
        feedback: 'Very well-researched and calculated mix proportions, adhering to all standard codes and practices.',
        fullReport: {
            overallGrade: 'A',
            overallReasoning: 'An exemplary submission. The student followed the ACI mix design procedure flawlessly, with clear calculations and justifications for each parameter choice. The final mix proportions are practical and well-documented.',
            extractedText: 'Step 1: Slump selection... Step 2: Water-cement ratio... Step 3: Coarse aggregate calculation... The final mix is 1:1.5:3.',
            questionByQuestionBreakdown: [
                { question: 'Determine the required water-cement ratio.', score: '10/10', extractedAnswer: 'Based on the required strength of 40MPa, the w/c ratio is 0.45.', feedback: 'Correctly identified from the standard charts and experience.'},
                { question: 'Calculate the volume of coarse aggregate.', score: '10/10', extractedAnswer: 'The volume of coarse aggregate per unit volume of concrete is 0.62 m^3.', feedback: 'Perfect calculation based on the fineness modulus of the fine aggregate.'}
            ]
        }
    },
    { 
        id: 'ga4', 
        studentName: 'Vinutha Naik', 
        assignmentName: 'Lab Report 3', 
        subject: 'Fluid Mechanics', 
        date: '2023-10-09', 
        grade: 'C+', 
        feedback: 'Bernoulli equation applications need more clarity, and the discussion on experimental errors was too brief.',
        fullReport: {
            overallGrade: 'C+',
            overallReasoning: 'The student collected the data correctly, but the analysis and discussion sections were weak. The application of Bernoulli\'s equation did not account for head loss, and the conclusion lacked a deep discussion of the results and potential sources of error.',
            extractedText: 'The data was recorded in the table. Applying Bernoulli equation, P1 + 0.5*rho*v1^2 = P2 + 0.5*rho*v2^2. The results match the theory.',
            questionByQuestionBreakdown: [
                { question: 'Present the collected experimental data.', score: '9/10', extractedAnswer: 'The data was recorded in the table.', feedback: 'Data is presented clearly and is well-organized.'},
                { question: 'Analyze the data using Bernoulli\'s principle.', score: '5/10', extractedAnswer: 'Applying Bernoulli equation, P1 + 0.5*rho*v1^2 = P2 + 0.5*rho*v2^2.', feedback: 'The ideal Bernoulli equation was used, but the report fails to discuss or account for real-world effects like friction and head loss, which is a critical part of the analysis.'},
                { question: 'Discuss the results and sources of error.', score: '4/10', extractedAnswer: 'The results match the theory. There might be some measurement error.', feedback: 'The discussion is far too brief. A detailed analysis of why the results might deviate from the ideal, and specific sources of error (e.g., parallax error, pipe friction), is expected.'}
            ]
        }
    },
    { 
        id: 'ga5', 
        studentName: 'Chaya', 
        assignmentName: 'Data Structures Assignment', 
        subject: 'Computer Science', 
        date: '2023-10-05', 
        grade: 'B', 
        feedback: 'Strong algorithm implementation, but needs better complexity analysis. The code for the linked list was efficient.',
        fullReport: {
            overallGrade: 'B',
            overallReasoning: 'The student is a strong coder, and her implementation of the required data structures was clean and effective. However, the theoretical part of the assignment, specifically the Big O analysis, was incomplete and lacked rigor.',
            extractedText: 'The linked list implementation includes insert, delete, and search functions. The binary tree is balanced using a simple rotation.',
            questionByQuestionBreakdown: [
                { question: 'Implement a doubly linked list.', score: '9/10', extractedAnswer: 'The linked list implementation includes insert, delete, and search functions.', feedback: 'Excellent implementation. The code is clean, efficient, and handles edge cases well.'},
                { question: 'Analyze the time complexity of your search function.', score: '5/10', extractedAnswer: 'The search function is fast.', feedback: 'This is not a sufficient analysis. You must provide the Big O notation for the worst-case and average-case scenarios and explain your reasoning.'}
            ]
        }
    },
    { 
        id: 'ga6', 
        studentName: 'Vinutha Naik', 
        assignmentName: 'Quantum Physics Intro', 
        subject: 'Physics', 
        date: '2023-10-02', 
        grade: 'A', 
        feedback: 'Great job. The explanations of wave-particle duality and the uncertainty principle were exceptionally clear.',
        fullReport: {
            overallGrade: 'A',
            overallReasoning: 'A thorough and insightful assignment. The student shows a deep conceptual understanding of the introductory quantum mechanics topics. The explanations were clear, and the examples used were very effective.',
            extractedText: 'Wave-particle duality means that particles can exhibit both wave and particle properties. Heisenberg\'s uncertainty principle states that we cannot know both the position and momentum of a particle with perfect accuracy.',
            questionByQuestionBreakdown: [
                { question: 'Explain wave-particle duality.', score: '10/10', extractedAnswer: 'Wave-particle duality means that particles can exhibit both wave and particle properties.', feedback: 'A perfect, concise explanation. The examples provided (electron diffraction) were excellent.'},
                { question: 'Describe the Heisenberg Uncertainty Principle.', score: '10/10', extractedAnswer: 'Heisenberg\'s uncertainty principle states that we cannot know both the position and momentum of a particle with perfect accuracy.', feedback: 'Excellent. The student also correctly provided the mathematical inequality and explained its implications.'}
            ]
        }
    },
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

    

    

    

    
