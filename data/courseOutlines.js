// Public study plans. Keep lesson bodies, notes and resource links out of this catalogue.
// Topic references: https://cbseacademic.nic.in/curriculum_2027.html
// https://jeemain.nta.nic.in/document/syllabus-2027/ and https://neet.nta.nic.in/
const maths11 = [
  'Sets', 'Relations and functions', 'Trigonometric functions', 'Complex numbers and quadratic equations',
  'Linear inequalities', 'Permutations and combinations', 'Binomial expansion', 'Sequences and series',
  'Straight lines', 'Conic sections', 'Introduction to 3D geometry', 'Limits and derivatives',
  'Statistics', 'Probability',
];
const maths12 = [
  'Relations and mappings', 'Inverse trigonometry', 'Matrices', 'Determinants', 'Continuity and differentiability',
  'Applications of derivatives', 'Integration', 'Areas under curves', 'Differential equations', 'Vector algebra',
  'Geometry in three dimensions', 'Linear programming', 'Conditional probability',
];
const physics11 = [
  'Units, measurement and errors', 'Motion in one dimension', 'Motion in a plane', 'Laws of motion',
  'Work, energy and power', 'Centre of mass and rotation', 'Gravitation', 'Solids and elasticity',
  'Fluid mechanics', 'Heat and thermal properties', 'Thermodynamics', 'Kinetic theory of gases', 'Oscillations', 'Waves',
];
const physics12 = [
  'Electric charges and fields', 'Potential and capacitance', 'Current electricity', 'Moving charges and magnetism',
  'Magnetic materials', 'Electromagnetic induction', 'Alternating current', 'Electromagnetic waves',
  'Ray optics and instruments', 'Wave optics', 'Matter waves and the photoelectric effect', 'Atoms', 'Nuclei',
  'Semiconductors and electronic devices',
];
const chemistry11 = [
  'Moles and stoichiometry', 'Atomic structure', 'Periodicity', 'Chemical bonding and molecular structure',
  'Chemical thermodynamics', 'Chemical and ionic equilibrium', 'Redox reactions',
  'Organic chemistry principles and methods', 'Hydrocarbons',
];
const chemistry12 = [
  'Solutions', 'Electrochemistry', 'Chemical kinetics', 'Transition and inner transition elements',
  'Coordination compounds', 'Haloalkanes and haloarenes', 'Alcohols, phenols and ethers',
  'Aldehydes, ketones and carboxylic acids', 'Amines', 'Biomolecules',
];
const biology11 = [
  'The living world', 'Biological classification', 'Plant kingdom', 'Animal kingdom', 'Flowering plant morphology',
  'Plant anatomy', 'Animal tissues and organs', 'Cell structure and function', 'Biomolecules', 'Cell cycle and division',
  'Photosynthesis', 'Plant respiration', 'Plant growth and development', 'Breathing and gas exchange',
  'Body fluids and circulation', 'Excretion', 'Locomotion and movement', 'Neural control and coordination',
  'Hormones and chemical coordination',
];
const biology12 = [
  'Sexual Reproduction in Flowering Plants', 'Human Reproduction', 'Reproductive Health',
  'Principles of Inheritance and Variation', 'Molecular Basis of Inheritance', 'Evolution', 'Human Health and Disease',
  'Microbes in Human Welfare', 'Biotechnology principles and processes', 'Applications of biotechnology',
  'Organisms and Populations', 'Ecosystem', 'Biodiversity and conservation',
];
const english = ['Reading comprehension', 'Vocabulary in context', 'Grammar and editing', 'Writing for different audiences',
  'Prose and character analysis', 'Poetry and imagery', 'Drama and dialogue'];
const physics = [...physics11, ...physics12, 'Experiments and data interpretation'];
const chemistry = [...chemistry11, ...chemistry12, 'p-block elements', 'Organic purification and analysis', 'Practical chemistry'];
const subjects = {
  class9: {
    Mathematics: ['Real numbers', 'Polynomials', 'Sequences and progressions', 'Algebraic identities',
      'Linear equations with two variables', 'The coordinate plane', 'Axioms and Euclidean geometry', 'Angle relationships',
      'Triangle congruence', 'Quadrilaterals', 'Circles', 'Area and perimeter', 'Surface area and volume', 'Statistics', 'Probability basics'],
    Science: ['Scientific enquiry', 'Cells', 'Plant and animal tissues', 'Describing motion', 'Mixtures and separation',
      'Forces and motion', 'Work and energy', 'Inside the atom', 'Atoms and molecules', 'Sound waves',
      'Reproduction', 'Diversity of life', 'Earth as a system'],
    'Social Science': ['Studying society', 'Landforms and surface processes', 'Weather and climate', 'The first civilisations',
      'Society and government to 1000 CE', 'Democratic systems', 'Elections', 'Economic choices', 'How prices are set',
      'Ocean ecosystems', 'Biomes and life on Earth', 'India from 1000 to 1700', 'India in a changing world',
      'Authority and citizenship', 'Entrepreneurship', 'Personal finance'],
    English: english,
  },
  class10: {
    Mathematics: ['Real numbers', 'Polynomials', 'Simultaneous linear equations', 'Quadratic equations', 'Arithmetic progressions',
      'Similar triangles', 'Coordinate geometry', 'Trigonometric ratios', 'Heights and distances', 'Circles and tangents',
      'Areas of sectors and segments', 'Surface areas and volumes', 'Statistics', 'Probability'],
    Science: ['Chemical reactions and equations', 'Acids, bases and salts', 'Metals and non-metals', 'Carbon compounds',
      'Life processes', 'Control and coordination', 'Reproduction in organisms', 'Heredity', 'Reflection and refraction',
      'Vision and colour', 'Electricity', 'Magnetic effects of current', 'Our environment'],
    'Social Science': ['Nationalism in Europe', 'Indian nationalism', 'The global economy in history', 'Industrialisation',
      'Print and society', 'Resources and development', 'Forests and wildlife', 'Water resources', 'Agriculture',
      'Minerals and energy', 'Manufacturing', 'Transport and trade', 'Power sharing', 'Federalism',
      'Gender, religion and caste', 'Political parties', 'Outcomes of democracy', 'Development', 'Economic sectors',
      'Money and credit', 'Globalisation and India', 'Consumer rights'],
    English: english,
  },
  class11: { Physics: physics11, Chemistry: chemistry11, Mathematics: maths11, Biology: biology11, English: english },
  class12: { Physics: physics12, Chemistry: chemistry12, Mathematics: maths12, Biology: biology12, English: english },
  jee: {
    Physics: physics,
    Chemistry: [...chemistry, 'Hydrogen and s-block chemistry', 'Metallurgy', 'Qualitative analysis', 'Solids and surface chemistry',
      'Polymers and everyday chemistry', 'Environmental chemistry'],
    Mathematics: [...maths11, ...maths12.filter(x => x !== 'Linear programming'), 'Advanced algebra and geometry problems'],
  },
  neet: { Biology: [...biology11, ...biology12], Physics: physics, Chemistry: chemistry },
};
const summaries = {
  class9: 'Build a foundation in mathematics, science, social science and English.',
  class10: 'Prepare for board exams with chapter-wise revision across four core subjects.',
  class11: 'Explore the science stream with physics, chemistry, maths, biology and English.',
  class12: 'Revise senior secondary science, mathematics and English for board exams.',
  jee: 'Prepare for JEE Main and Advanced with physics, chemistry and mathematics.',
  neet: 'Study biology, physics and chemistry across Classes 11 and 12 for NEET UG.',
};
export function courseOutline(exam) {
  return {
    subtitle: summaries[exam],
    outline: Object.entries(subjects[exam]).map(([subject, chapters]) => ({ subject, chapters })),
  };
}
