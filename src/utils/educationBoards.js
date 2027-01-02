// Codes are stored instead of display labels. An empty list means All India.
export const boardOptions = [
    { id: 'CBSE', name: 'Central Board of Secondary Education' },
    { id: 'ICSE', name: 'ICSE / ISC', aliases: ['CISCE', 'ISC'] },
    { id: 'NEET', name: 'NEET UG', exams: ['neet'] },
    { id: 'IIT JEE', name: 'JEE Main & Advanced', aliases: ['JEE'], exams: ['jee', 'jee_main', 'jee_adv'] },
    { id: 'MPBSE', state: 'Madhya Pradesh', aliases: ['MP Board'] },
    { id: 'RBSE', state: 'Rajasthan', aliases: ['BSER'] },
    { id: 'UPMSP', state: 'Uttar Pradesh', aliases: ['UP Board'] },
    { id: 'BSEB', state: 'Bihar' },
    { id: 'MSBSHSE', state: 'Maharashtra' },
    { id: 'GSEB', state: 'Gujarat', aliases: ['GSHSEB'] },
    { id: 'HBSE', state: 'Haryana', aliases: ['BSEH'] },
];
