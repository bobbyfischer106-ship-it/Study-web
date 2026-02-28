import { Calculator, FlaskConical, Globe, Languages, BookOpen, Monitor, Leaf, ScrollText } from 'lucide-react';

export const subjectsData = [
  {
    id: 'math',
    name: { en: 'Mathematics', bn: 'গণিত' },
    icon: Calculator,
    color: 'text-blue-400', bg: 'bg-blue-400/10',
    desc: { en: 'Algebra, Geometry, and more.', bn: 'বীজগণিত, জ্যামিতি এবং আরও অনেক কিছু।' },
    chapters: [
      { 
        id: 'm1', 
        title: { en: 'Chapter 1: Patterns', bn: 'অধ্যায় ১: প্যাটার্ন' }, 
        desc: { en: 'Numerical and geometrical patterns.', bn: 'সাংখ্যিক ও জ্যামিতিক প্যাটার্ন।' },
        topics: [
          { title: { en: 'Numerical Patterns', bn: 'সাংখ্যিক প্যাটার্ন' }, desc: { en: 'Sequences of numbers following a specific rule.', bn: 'নির্দিষ্ট নিয়ম মেনে চলা সংখ্যার ক্রম।' } },
          { title: { en: 'Geometrical Patterns', bn: 'জ্যামিতিক প্যাটার্ন' }, desc: { en: 'Patterns formed by geometric shapes.', bn: 'জ্যামিতিক আকৃতি দ্বারা গঠিত প্যাটার্ন।' } },
          { title: { en: 'Magic Squares', bn: 'ম্যাজিক বর্গ' }, desc: { en: 'A square grid where numbers in each row, column, and diagonal add up to the same sum.', bn: 'একটি বর্গাকার গ্রিড যেখানে প্রতিটি সারি, কলাম এবং কর্ণের সংখ্যার যোগফল সমান।' } },
          { title: { en: 'Fibonacci Numbers', bn: 'ফিবোনাচ্চি সংখ্যা' }, desc: { en: 'A series of numbers where each number is the sum of the two preceding ones.', bn: 'সংখ্যার একটি ধারা যেখানে প্রতিটি সংখ্যা পূর্ববর্তী দুটি সংখ্যার যোগফল।' } }
        ]
      },
      { 
        id: 'm2', 
        title: { en: 'Chapter 2: Profits', bn: 'অধ্যায় ২: মুনাফা' }, 
        desc: { en: 'Simple and compound profits.', bn: 'সরল ও চক্রবৃদ্ধি মুনাফা।' },
        topics: [
          { title: { en: 'Simple Profit', bn: 'সরল মুনাফা' }, desc: { en: 'Profit calculated only on the principal amount.', bn: 'শুধুমাত্র আসল টাকার ওপর হিসাব করা মুনাফা।' } },
          { title: { en: 'Compound Profit', bn: 'চক্রবৃদ্ধি মুনাফা' }, desc: { en: 'Profit calculated on the principal and the accumulated profit.', bn: 'আসল এবং জমা হওয়া মুনাফার ওপর হিসাব করা মুনাফা।' } },
          { title: { en: 'Profit Percentage', bn: 'মুনাফার হার' }, desc: { en: 'Calculation of profit rate per annum.', bn: 'বার্ষিক মুনাফার হারের হিসাব।' } }
        ]
      },
      { 
        id: 'm3', 
        title: { en: 'Chapter 3: Measurement', bn: 'অধ্যায় ৩: পরিমাপ' }, 
        desc: { en: 'Metric and British systems of measurement.', bn: 'পরিমাপের মেট্রিক ও ব্রিটিশ পদ্ধতি।' },
        topics: [
          { title: { en: 'Length Measurement', bn: 'দৈর্ঘ্য পরিমাপ' }, desc: { en: 'Units and conversion of length.', bn: 'দৈর্ঘ্যের একক এবং রূপান্তর।' } },
          { title: { en: 'Weight Measurement', bn: 'ওজন পরিমাপ' }, desc: { en: 'Units and conversion of weight.', bn: 'ওজনের একক এবং রূপান্তর।' } },
          { title: { en: 'Area Measurement', bn: 'ক্ষেত্রফল পরিমাপ' }, desc: { en: 'Calculating area of different shapes.', bn: 'বিভিন্ন আকৃতির ক্ষেত্রফল নির্ণয়।' } }
        ]
      },
      { 
        id: 'm4', 
        title: { en: 'Chapter 4: Algebraic Formulae and Applications', bn: 'অধ্যায় ৪: বীজগণিতীয় সূত্রাবলি ও প্রয়োগ' }, 
        desc: { en: 'Algebraic formulae, factorization, HCF and LCM.', bn: 'বীজগণিতীয় সূত্র, উৎপাদকে বিশ্লেষণ, গ.সা.গু ও ল.সা.গু।' },
        topics: [
          { title: { en: 'Square Formulae', bn: 'বর্গের সূত্রাবলি' }, desc: { en: 'Formulas related to squares of algebraic expressions.', bn: 'বীজগণিতীয় রাশির বর্গ সম্পর্কিত সূত্র।' } },
          { title: { en: 'Cube Formulae', bn: 'ঘনের সূত্রাবলি' }, desc: { en: 'Formulas related to cubes of algebraic expressions.', bn: 'বীজগণিতীয় রাশির ঘন সম্পর্কিত সূত্র।' } },
          { title: { en: 'Factorization', bn: 'উৎপাদকে বিশ্লেষণ' }, desc: { en: 'Breaking down expressions into factors.', bn: 'রাশিকে উৎপাদকে বিভাজন।' } }
        ]
      },
      { 
        id: 'm5', 
        title: { en: 'Chapter 5: Algebraic Fractions', bn: 'অধ্যায় ৫: বীজগণিতীয় ভগ্নাংশ' }, 
        desc: { en: 'Operations on algebraic fractions.', bn: 'বীজগণিতীয় ভগ্নাংশের যোগ, বিয়োগ, গুণ ও ভাগ।' },
        topics: [
          { title: { en: 'Reduction of Fractions', bn: 'ভগ্নাংশের লঘুকরণ' }, desc: { en: 'Simplifying algebraic fractions.', bn: 'বীজগণিতীয় ভগ্নাংশ সরলীকরণ।' } },
          { title: { en: 'Common Denominator', bn: 'সাধারণ হরবিশিষ্টকরণ' }, desc: { en: 'Converting fractions to have the same denominator.', bn: 'ভগ্নাংশগুলোকে একই হরবিশিষ্ট করা।' } },
          { title: { en: 'Operations', bn: 'ক্রিয়া' }, desc: { en: 'Addition, subtraction, multiplication, and division of fractions.', bn: 'ভগ্নাংশের যোগ, বিয়োগ, গুণ এবং ভাগ।' } }
        ]
      },
      { 
        id: 'm6', 
        title: { en: 'Chapter 6: Simple Simultaneous Equations', bn: 'অধ্যায় ৬: সরল সহসমীকরণ' }, 
        desc: { en: 'Substitution, elimination and graphical methods.', bn: 'প্রতিস্থাপন, অপনয়ন ও লৈখিক পদ্ধতি।' },
        topics: [
          { title: { en: 'Substitution Method', bn: 'প্রতিস্থাপন পদ্ধতি' }, desc: { en: 'Solving equations by substituting one variable.', bn: 'একটি চলক প্রতিস্থাপন করে সমীকরণ সমাধান।' } },
          { title: { en: 'Elimination Method', bn: 'অপনয়ন পদ্ধতি' }, desc: { en: 'Solving equations by eliminating one variable.', bn: 'একটি চলক অপনয়ন করে সমীকরণ সমাধান।' } },
          { title: { en: 'Graphical Method', bn: 'লৈখিক পদ্ধতি' }, desc: { en: 'Solving equations using graphs.', bn: 'লেখচিত্র ব্যবহার করে সমীকরণ সমাধান।' } }
        ]
      },
      { 
        id: 'm7', 
        title: { en: 'Chapter 7: Set', bn: 'অধ্যায় ৭: সেট' }, 
        desc: { en: 'Concepts of sets and Venn diagrams.', bn: 'সেটের ধারণা এবং ভেন চিত্র।' },
        topics: [
          { title: { en: 'Set Notation', bn: 'সেট প্রকাশ পদ্ধতি' }, desc: { en: 'Roster and Set Builder methods.', bn: 'তালিকা এবং সেট গঠন পদ্ধতি।' } },
          { title: { en: 'Types of Sets', bn: 'সেটের প্রকারভেদ' }, desc: { en: 'Finite, infinite, empty, and universal sets.', bn: 'সসীম, অসীম, ফাঁকা এবং সার্বিক সেট।' } },
          { title: { en: 'Venn Diagrams', bn: 'ভেন চিত্র' }, desc: { en: 'Diagrammatic representation of sets.', bn: 'সেটের চিত্ররূপ।' } }
        ]
      },
      { 
        id: 'm8', 
        title: { en: 'Chapter 8: Quadrilateral', bn: 'অধ্যায় ৮: চতুর্ভুজ' }, 
        desc: { en: 'Properties and constructions of quadrilaterals.', bn: 'চতুর্ভুজের বৈশিষ্ট্য ও অঙ্কন।' },
        topics: [
          { title: { en: 'Types of Quadrilaterals', bn: 'চতুর্ভুজের প্রকারভেদ' }, desc: { en: 'Square, rectangle, parallelogram, rhombus, trapezium.', bn: 'বর্গ, আয়ত, সামান্তরিক, রম্বস, ট্রাপিজিয়াম।' } },
          { title: { en: 'Theorems', bn: 'উপপাদ্য' }, desc: { en: 'Theorems related to quadrilaterals.', bn: 'চতুর্ভুজ সম্পর্কিত উপপাদ্য।' } },
          { title: { en: 'Construction', bn: 'সম্পাদ্য' }, desc: { en: 'Constructing quadrilaterals with given measurements.', bn: 'প্রদত্ত পরিমাপ দিয়ে চতুর্ভুজ অঙ্কন।' } }
        ]
      },
      { 
        id: 'm9', 
        title: { en: 'Chapter 9: Pythagoras Theorem', bn: 'অধ্যায় ৯: পিথাগোরাসের উপপাদ্য' }, 
        desc: { en: 'Pythagoras theorem and its applications.', bn: 'পিথাগোরাসের উপপাদ্য ও এর প্রয়োগ।' },
        topics: [
          { title: { en: 'The Theorem', bn: 'উপপাদ্যটি' }, desc: { en: 'Statement and proof of Pythagoras theorem.', bn: 'পিথাগোরাসের উপপাদ্যের বিবৃতি ও প্রমাণ।' } },
          { title: { en: 'Converse Theorem', bn: 'বিপরীত উপপাদ্য' }, desc: { en: 'Converse of Pythagoras theorem.', bn: 'পিথাগোরাসের বিপরীত উপপাদ্য।' } },
          { title: { en: 'Applications', bn: 'প্রয়োগ' }, desc: { en: 'Solving problems using the theorem.', bn: 'উপপাদ্য ব্যবহার করে সমস্যা সমাধান।' } }
        ]
      },
      { 
        id: 'm10', 
        title: { en: 'Chapter 10: Circle', bn: 'অধ্যায় ১০: বৃত্ত' }, 
        desc: { en: 'Theorems related to circles.', bn: 'বৃত্ত সম্পর্কিত উপপাদ্য।' },
        topics: [
          { title: { en: 'Parts of a Circle', bn: 'বৃত্তের অংশ' }, desc: { en: 'Radius, diameter, chord, arc, sector.', bn: 'ব্যাসার্ধ, ব্যাস, জ্যা, চাপ, বৃত্তকলা।' } },
          { title: { en: 'Theorems', bn: 'উপপাদ্য' }, desc: { en: 'Theorems related to chords and angles.', bn: 'জ্যা এবং কোণ সম্পর্কিত উপপাদ্য।' } },
          { title: { en: 'Construction', bn: 'সম্পাদ্য' }, desc: { en: 'Constructing circles and tangents.', bn: 'বৃত্ত এবং স্পর্শক অঙ্কন।' } }
        ]
      },
      { 
        id: 'm11', 
        title: { en: 'Chapter 11: Information and Data', bn: 'অধ্যায় ১১: তথ্য ও উপাত্ত' }, 
        desc: { en: 'Statistics, mean, median, mode and pie-charts.', bn: 'পরিসংখ্যান, গড়, মধ্যক, প্রচুরক এবং পাইচিত্র।' },
        topics: [
          { title: { en: 'Central Tendency', bn: 'কেন্দ্রীয় প্রবণতা' }, desc: { en: 'Mean, median, and mode.', bn: 'গড়, মধ্যক এবং প্রচুরক।' } },
          { title: { en: 'Frequency Distribution', bn: 'গণসংখ্যা নিবেশন' }, desc: { en: 'Constructing frequency distribution tables.', bn: 'গণসংখ্যা নিবেশন সারণি তৈরি।' } },
          { title: { en: 'Pie Charts', bn: 'পাইচিত্র' }, desc: { en: 'Representing data in pie charts.', bn: 'পাইচিত্রের মাধ্যমে উপাত্ত উপস্থাপন।' } }
        ]
      },
    ]
  },
  {
    id: 'science',
    name: { en: 'Science', bn: 'বিজ্ঞান' },
    icon: FlaskConical,
    color: 'text-green-400', bg: 'bg-green-400/10',
    desc: { en: 'Physics, Chemistry, Biology.', bn: 'পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান।' },
    chapters: [
      { 
        id: 's1', 
        title: { en: 'Chapter 1: Classification of Animal World', bn: 'অধ্যায় ১: প্রাণিজগতের শ্রেণিবিন্যাস' }, 
        desc: { en: 'Classification of invertebrate and vertebrate animals.', bn: 'অমেরুদণ্ডী ও মেরুদণ্ডী প্রাণীর শ্রেণিবিন্যাস।' },
        topics: [
          { title: { en: 'Invertebrates', bn: 'অমেরুদণ্ডী প্রাণী' }, desc: { en: 'Characteristics and phyla of invertebrates.', bn: 'অমেরুদণ্ডী প্রাণীর বৈশিষ্ট্য ও পর্ব।' } },
          { title: { en: 'Vertebrates', bn: 'মেরুদণ্ডী প্রাণী' }, desc: { en: 'Classes of vertebrates like mammals, birds, reptiles.', bn: 'স্তন্যপায়ী, পাখি, সরীসৃপ ইত্যাদি মেরুদণ্ডী প্রাণীর শ্রেণি।' } },
          { title: { en: 'Binomial Nomenclature', bn: 'দ্বিপদ নামকরণ' }, desc: { en: 'Scientific naming of organisms.', bn: 'জীবের বৈজ্ঞানিক নামকরণ।' } }
        ]
      },
      { 
        id: 's2', 
        title: { en: 'Chapter 2: Growth and Heredity of Living Organism', bn: 'অধ্যায় ২: জীবের বৃদ্ধি ও বংশগতি' }, 
        desc: { en: 'Cell division, mitosis, meiosis, and heredity.', bn: 'কোষ বিভাজন, মাইটোসিস, মিয়োসিস এবং বংশগতি।' },
        topics: [
          { title: { en: 'Mitosis', bn: 'মাইটোসিস' }, desc: { en: 'Cell division for growth.', bn: 'বৃদ্ধির জন্য কোষ বিভাজন।' } },
          { title: { en: 'Meiosis', bn: 'মিয়োসিস' }, desc: { en: 'Cell division for reproduction.', bn: 'প্রজননের জন্য কোষ বিভাজন।' } },
          { title: { en: 'Heredity', bn: 'বংশগতি' }, desc: { en: 'Transmission of traits from parents to offspring.', bn: 'পিতামাতা থেকে সন্তানের মধ্যে বৈশিষ্ট্যের সঞ্চারণ।' } }
        ]
      },
      { 
        id: 's3', 
        title: { en: 'Chapter 3: Diffusion, Osmosis and Transpiration', bn: 'অধ্যায় ৩: ব্যাপন, অভিস্রবণ ও প্রস্বেদন' }, 
        desc: { en: 'Processes of diffusion, osmosis, and water absorption.', bn: 'ব্যাপন, অভিস্রবণ এবং পানি শোষণের প্রক্রিয়া।' },
        topics: [
          { title: { en: 'Diffusion', bn: 'ব্যাপন' }, desc: { en: 'Movement of particles from high to low concentration.', bn: 'উচ্চ ঘনত্ব থেকে কম ঘনত্বের দিকে কণার চলাচল।' } },
          { title: { en: 'Osmosis', bn: 'অভিস্রবণ' }, desc: { en: 'Movement of solvent through a semi-permeable membrane.', bn: 'অর্ধভেদ্য পর্দার মধ্য দিয়ে দ্রাবকের চলাচল।' } },
          { title: { en: 'Transpiration', bn: 'প্রস্বেদন' }, desc: { en: 'Loss of water vapor from plants.', bn: 'উদ্ভিদ থেকে জলীয় বাষ্পের নির্গমন।' } }
        ]
      },
      { 
        id: 's4', 
        title: { en: 'Chapter 4: Reproduction in Plants', bn: 'অধ্যায় ৪: উদ্ভিদে বংশবৃদ্ধি' }, 
        desc: { en: 'Sexual and asexual reproduction, pollination, and fertilization.', bn: 'যৌন ও অযৌন প্রজনন, পরাগায়ন এবং নিষেক।' },
        topics: [
          { title: { en: 'Asexual Reproduction', bn: 'অযৌন প্রজনন' }, desc: { en: 'Reproduction without gametes.', bn: 'গ্যামেট ছাড়া প্রজনন।' } },
          { title: { en: 'Sexual Reproduction', bn: 'যৌন প্রজনন' }, desc: { en: 'Reproduction involving flowers and seeds.', bn: 'ফুল ও বীজের মাধ্যমে প্রজনন।' } },
          { title: { en: 'Pollination', bn: 'পরাগায়ন' }, desc: { en: 'Transfer of pollen grains.', bn: 'পরাগরেণুর স্থানান্তর।' } }
        ]
      },
      { 
        id: 's5', 
        title: { en: 'Chapter 5: Co-ordination and Secretion', bn: 'অধ্যায় ৫: সমন্বয় ও নিঃসরণ' }, 
        desc: { en: 'Nervous system, brain, spinal cord, and excretory system.', bn: 'স্নায়ুতন্ত্র, মস্তিষ্ক, সুষুম্নাকাণ্ড এবং রেচনতন্ত্র।' },
        topics: [
          { title: { en: 'Nervous System', bn: 'স্নায়ুতন্ত্র' }, desc: { en: 'Brain, spinal cord, and nerves.', bn: 'মস্তিষ্ক, সুষুম্নাকাণ্ড এবং স্নায়ু।' } },
          { title: { en: 'Hormones', bn: 'হরমোন' }, desc: { en: 'Chemical messengers in the body.', bn: 'শরীরের রাসায়নিক বার্তাবাহক।' } },
          { title: { en: 'Excretion', bn: 'রেচন' }, desc: { en: 'Removal of waste products.', bn: 'বর্জ্য পদার্থের অপসারণ।' } }
        ]
      },
      { 
        id: 's6', 
        title: { en: 'Chapter 6: The Structure of Atoms', bn: 'অধ্যায় ৬: পরমাণুর গঠন' }, 
        desc: { en: 'Atomic models, atomic number, mass number, and isotopes.', bn: 'পরমাণুর মডেল, পারমাণবিক সংখ্যা, ভর সংখ্যা এবং আইসোটোপ।' },
        topics: [
          { title: { en: 'Atomic Structure', bn: 'পরমাণুর গঠন' }, desc: { en: 'Protons, neutrons, and electrons.', bn: 'প্রোটন, নিউট্রন এবং ইলেকট্রন।' } },
          { title: { en: 'Isotopes', bn: 'আইসোটোপ' }, desc: { en: 'Atoms with same atomic number but different mass number.', bn: 'একই পারমাণবিক সংখ্যা কিন্তু ভিন্ন ভর বিশিষ্ট পরমাণু।' } },
          { title: { en: 'Electron Configuration', bn: 'ইলেকট্রন বিন্যাস' }, desc: { en: 'Arrangement of electrons in shells.', bn: 'কক্ষপথে ইলেকট্রনের বিন্যাস।' } }
        ]
      },
      { 
        id: 's7', 
        title: { en: 'Chapter 7: The Earth and Gravitation', bn: 'অধ্যায় ৭: পৃথিবী ও মহাকর্ষ' }, 
        desc: { en: 'Gravitation, acceleration due to gravity, mass, and weight.', bn: 'মহাকর্ষ, অভিকর্ষজ ত্বরণ, ভর এবং ওজন।' },
        topics: [
          { title: { en: 'Gravitation', bn: 'মহাকর্ষ' }, desc: { en: 'Force of attraction between two masses.', bn: 'দুটি ভরের মধ্যে আকর্ষণ বল।' } },
          { title: { en: 'Gravity', bn: 'অভিকর্ষ' }, desc: { en: 'Earth\'s attraction force.', bn: 'পৃথিবীর আকর্ষণ বল।' } },
          { title: { en: 'Mass and Weight', bn: 'ভর ও ওজন' }, desc: { en: 'Difference between mass and weight.', bn: 'ভর ও ওজনের পার্থক্য।' } }
        ]
      },
      { 
        id: 's8', 
        title: { en: 'Chapter 8: Chemical Reaction', bn: 'অধ্যায় ৮: রাসায়নিক বিক্রিয়া' }, 
        desc: { en: 'Types of chemical reactions, symbols, formula, and valency.', bn: 'রাসায়নিক বিক্রিয়ার প্রকারভেদ, প্রতীক, সংকেত এবং যোজনী।' },
        topics: [
          { title: { en: 'Chemical Symbols', bn: 'রাসায়নিক প্রতীক' }, desc: { en: 'Symbols and formulas of elements and compounds.', bn: 'মৌল ও যৌগের প্রতীক ও সংকেত।' } },
          { title: { en: 'Types of Reactions', bn: 'বিক্রিয়ার প্রকারভেদ' }, desc: { en: 'Addition, combustion, substitution reactions.', bn: 'সংযোজন, দহন, প্রতিস্থাপন বিক্রিয়া।' } },
          { title: { en: 'Energy in Reactions', bn: 'বিক্রিয়ায় শক্তি' }, desc: { en: 'Exothermic and endothermic reactions.', bn: 'তাপোৎপাদী ও তাপহারী বিক্রিয়া।' } }
        ]
      },
      { 
        id: 's9', 
        title: { en: 'Chapter 9: Electric Circuits and Current Electricity', bn: 'অধ্যায় ৯: বর্তনী ও চলবিদ্যুৎ' }, 
        desc: { en: 'Electric potential, current, resistance, Ohm\'s law, and circuits.', bn: 'তড়িৎ বিভব, প্রবাহ, রোধ, ওহমের সূত্র এবং বর্তনী।' },
        topics: [
          { title: { en: 'Electric Current', bn: 'তড়িৎ প্রবাহ' }, desc: { en: 'Flow of electric charge.', bn: 'তড়িৎ আধানের প্রবাহ।' } },
          { title: { en: 'Ohm\'s Law', bn: 'ওহমের সূত্র' }, desc: { en: 'Relationship between voltage, current, and resistance.', bn: 'বিভব, প্রবাহ এবং রোধের সম্পর্ক।' } },
          { title: { en: 'Circuits', bn: 'বর্তনী' }, desc: { en: 'Series and parallel circuits.', bn: 'শ্রেণি ও সমান্তরাল বর্তনী।' } }
        ]
      },
      { 
        id: 's10', 
        title: { en: 'Chapter 10: Acid, Base and Salt', bn: 'অধ্যায় ১০: অম্ল, ক্ষারক ও লবণ' }, 
        desc: { en: 'Properties and uses of acids, bases, and salts.', bn: 'অ্যাসিড, ক্ষারক এবং লবণের বৈশিষ্ট্য ও ব্যবহার।' },
        topics: [
          { title: { en: 'Acids', bn: 'অ্যাসিড' }, desc: { en: 'Properties and uses of acids.', bn: 'অ্যাসিডের বৈশিষ্ট্য ও ব্যবহার।' } },
          { title: { en: 'Bases', bn: 'ক্ষারক' }, desc: { en: 'Properties and uses of bases.', bn: 'ক্ষারকের বৈশিষ্ট্য ও ব্যবহার।' } },
          { title: { en: 'Salts', bn: 'লবণ' }, desc: { en: 'Formation and uses of salts.', bn: 'লবণের গঠন ও ব্যবহার।' } }
        ]
      },
      { 
        id: 's11', 
        title: { en: 'Chapter 11: Light', bn: 'অধ্যায় ১১: আলো' }, 
        desc: { en: 'Refraction of light, total internal reflection, and human eye.', bn: 'আলোর প্রতিসরণ, পূর্ণ অভ্যন্তরীণ প্রতিফলন এবং মানব চক্ষু।' },
        topics: [
          { title: { en: 'Refraction', bn: 'প্রতিসরণ' }, desc: { en: 'Bending of light when passing through mediums.', bn: 'মাধ্যম পরিবর্তনের সময় আলোর দিক পরিবর্তন।' } },
          { title: { en: 'Total Internal Reflection', bn: 'পূর্ণ অভ্যন্তরীণ প্রতিফলন' }, desc: { en: 'Reflection within a denser medium.', bn: 'ঘন মাধ্যমের অভ্যন্তরে প্রতিফলন।' } },
          { title: { en: 'Lenses', bn: 'লেন্স' }, desc: { en: 'Convex and concave lenses.', bn: 'উত্তল ও অবতল লেন্স।' } }
        ]
      },
      { 
        id: 's12', 
        title: { en: 'Chapter 12: The Outer Space and Satellites', bn: 'অধ্যায় ১২: মহাকাশ ও উপগ্রহ' }, 
        desc: { en: 'The universe, natural and artificial satellites.', bn: 'মহাবিশ্ব, প্রাকৃতিক এবং কৃত্রিম উপগ্রহ।' },
        topics: [
          { title: { en: 'The Universe', bn: 'মহাবিশ্ব' }, desc: { en: 'Origin and components of the universe.', bn: 'মহাবিশ্বের উৎপত্তি ও উপাদান।' } },
          { title: { en: 'Satellites', bn: 'উপগ্রহ' }, desc: { en: 'Natural vs artificial satellites.', bn: 'প্রাকৃতিক ও কৃত্রিম উপগ্রহ।' } },
          { title: { en: 'Space Travel', bn: 'মহাকাশ ভ্রমণ' }, desc: { en: 'History and future of space exploration.', bn: 'মহাকাশ অভিযানের ইতিহাস ও ভবিষ্যৎ।' } }
        ]
      },
      { 
        id: 's13', 
        title: { en: 'Chapter 13: Food and Nutrition', bn: 'অধ্যায় ১৩: খাদ্য ও পুষ্টি' }, 
        desc: { en: 'Nutritional value, food elements, vitamins, and minerals.', bn: 'পুষ্টিমান, খাদ্য উপাদান, ভিটামিন এবং খনিজ লবণ।' },
        topics: [
          { title: { en: 'Food Elements', bn: 'খাদ্য উপাদান' }, desc: { en: 'Carbohydrates, proteins, fats, vitamins, minerals, water.', bn: 'শর্করা, আমিষ, স্নেহ, ভিটামিন, খনিজ লবণ, পানি।' } },
          { title: { en: 'Balanced Diet', bn: 'সুষম খাদ্য' }, desc: { en: 'Diet containing all nutrients in correct proportions.', bn: 'সঠিক অনুপাতে সকল পুষ্টি উপাদান সমৃদ্ধ খাবার।' } },
          { title: { en: 'Deficiency Diseases', bn: 'অভাবজনিত রোগ' }, desc: { en: 'Diseases caused by lack of nutrients.', bn: 'পুষ্টির অভাবে সৃষ্ট রোগ।' } }
        ]
      },
      { 
        id: 's14', 
        title: { en: 'Chapter 14: Environment and Ecosystem', bn: 'অধ্যায় ১৪: পরিবেশ এবং বাস্তুতন্ত্র' }, 
        desc: { en: 'Components of ecosystem, food chain, and food web.', bn: 'বাস্তুতন্ত্রের উপাদান, খাদ্য শৃঙ্খল এবং খাদ্য জাল।' },
        topics: [
          { title: { en: 'Ecosystem', bn: 'বাস্তুতন্ত্র' }, desc: { en: 'Interaction between living and non-living things.', bn: 'জীব ও অজীব উপাদানের মিথস্ক্রিয়া।' } },
          { title: { en: 'Food Chain', bn: 'খাদ্য শৃঙ্খল' }, desc: { en: 'Flow of energy from producers to consumers.', bn: 'উৎপাদক থেকে খাদক পর্যন্ত শক্তির প্রবাহ।' } },
          { title: { en: 'Biodiversity', bn: 'জীববৈচিত্র্য' }, desc: { en: 'Variety of life in an ecosystem.', bn: 'বাস্তুতন্ত্রে জীবের বৈচিত্র্য।' } }
        ]
      },
    ]
  },
  {
    id: 'bgs',
    name: { en: 'Bangladesh and Global Studies', bn: 'বাংলাদেশ ও বিশ্বপরিচয়' },
    icon: Globe,
    color: 'text-orange-400', bg: 'bg-orange-400/10',
    desc: { en: 'Bangladesh and Global Studies.', bn: 'বাংলাদেশ ও বিশ্বপরিচয়।' },
    chapters: [
      { 
        id: 'b1', 
        title: { en: 'Chapter 1: Colonial Age and the Liberation War of Bengal', bn: 'অধ্যায় ১: বাংলায় ঔপনিবেশিক যুগ ও স্বাধীনতা সংগ্রাম' }, 
        desc: { en: 'History of colonial rule and liberation.', bn: 'ঔপনিবেশিক শাসন এবং মুক্তিযুদ্ধের ইতিহাস।' },
        topics: [
          { title: { en: 'Colonial Rule', bn: 'ঔপনিবেশিক শাসন' }, desc: { en: 'British rule in Bengal.', bn: 'বাংলায় ব্রিটিশ শাসন।' } },
          { title: { en: 'Liberation War', bn: 'মুক্তিযুদ্ধ' }, desc: { en: 'The struggle for independence in 1971.', bn: '১৯৭১ সালের স্বাধীনতা সংগ্রাম।' } }
        ]
      },
      { 
        id: 'b2', 
        title: { en: 'Chapter 2: Description of Archaeological Heritage of Colonial Age', bn: 'অধ্যায় ২: ঔপনিবেশিক যুগের প্রত্নতাত্ত্বিক ঐতিহ্যের বর্ণনা' }, 
        desc: { en: 'Historical sites and artifacts.', bn: 'ঐতিহাসিক স্থান এবং প্রত্নতাত্ত্বিক নিদর্শন।' }, 
        topics: [
          { title: { en: 'Sonargaon', bn: 'সোনারগাঁও' }, desc: { en: 'Historical capital and trade center.', bn: 'ঐতিহাসিক রাজধানী এবং বাণিজ্য কেন্দ্র।' } },
          { title: { en: 'Ahsan Manzil', bn: 'আহসান মঞ্জিল' }, desc: { en: 'Architectural masterpiece of the Nawab family.', bn: 'নওয়াব পরিবারের স্থাপত্য নিদর্শন।' } }
        ] 
      },
      { 
        id: 'b3', 
        title: { en: 'Chapter 3: The Liberation War of Bangladesh And Democratic Struggles', bn: 'অধ্যায় ৩: বাংলাদেশের মুক্তিযুদ্ধ ও গণতান্ত্রিক সংগ্রাম' }, 
        desc: { en: 'The 1971 war and democratic movements.', bn: '১৯৭১ সালের মুক্তিযুদ্ধ এবং গণতান্ত্রিক আন্দোলন।' }, 
        topics: [
          { title: { en: '7th March Speech', bn: '৭ই মার্চের ভাষণ' }, desc: { en: 'Historic speech by Bangabandhu Sheikh Mujibur Rahman.', bn: 'বঙ্গবন্ধু শেখ মুজিবুর রহমানের ঐতিহাসিক ভাষণ।' } },
          { title: { en: 'Declaration of Independence', bn: 'স্বাধীনতার ঘোষণা' }, desc: { en: 'The formal declaration of independence.', bn: 'স্বাধীনতার আনুষ্ঠানিক ঘোষণা।' } },
          { title: { en: 'Victory Day', bn: 'বিজয় দিবস' }, desc: { en: 'Surrender of Pakistani forces on 16th December.', bn: '১৬ই ডিসেম্বর পাকিস্তানি বাহিনীর আত্মসমর্পণ।' } }
        ] 
      },
      { 
        id: 'b4', 
        title: { en: 'Chapter 4: Economy of Bangladesh', bn: 'অধ্যায় ৪: বাংলাদেশের অর্থনীতি' }, 
        desc: { en: 'Economic sectors and development.', bn: 'অর্থনৈতিক খাত এবং উন্নয়ন।' }, 
        topics: [
          { title: { en: 'Agriculture', bn: 'কৃষি' }, desc: { en: 'Role of agriculture in the economy.', bn: 'অর্থনীতিতে কৃষির ভূমিকা।' } },
          { title: { en: 'Industry', bn: 'শিল্প' }, desc: { en: 'Garments and other major industries.', bn: 'পোশাক এবং অন্যান্য প্রধান শিল্প।' } },
          { title: { en: 'Remittance', bn: 'রেমিট্যান্স' }, desc: { en: 'Contribution of expatriates to the economy.', bn: 'অর্থনীতিতে প্রবাসীদের অবদান।' } }
        ] 
      },
      { 
        id: 'b5', 
        title: { en: 'Chapter 5: Bangladesh: State and Government System', bn: 'অধ্যায় ৫: বাংলাদেশ: রাষ্ট্র ও সরকার ব্যবস্থা' }, 
        desc: { en: 'Structure of the government and constitution.', bn: 'সরকারের কাঠামো এবং সংবিধান।' }, 
        topics: [
          { title: { en: 'Constitution', bn: 'সংবিধান' }, desc: { en: 'The supreme law of Bangladesh.', bn: 'বাংলাদেশের সর্বোচ্চ আইন।' } },
          { title: { en: 'Executive Branch', bn: 'নির্বাহী বিভাগ' }, desc: { en: 'Functions of the President and Prime Minister.', bn: 'রাষ্ট্রপতি এবং প্রধানমন্ত্রীর কার্যাবলী।' } },
          { title: { en: 'Legislative Branch', bn: 'আইনসভা' }, desc: { en: 'Parliament and law-making process.', bn: 'সংসদ এবং আইন প্রণয়ন প্রক্রিয়া।' } }
        ] 
      },
      { 
        id: 'b6', 
        title: { en: 'Chapter 6: Cultural Changes of Bangladesh', bn: 'অধ্যায় ৬: বাংলাদেশের সাংস্কৃতিক পরিবর্তন' }, 
        desc: { en: 'Evolution of culture and traditions.', bn: 'সংস্কৃতি এবং ঐতিহ্যের বিবর্তন।' }, 
        topics: [
          { title: { en: 'Folk Culture', bn: 'লোকসংস্কৃতি' }, desc: { en: 'Traditional music, art, and festivals.', bn: 'ঐতিহ্যবাহী সঙ্গীত, শিল্প এবং উৎসব।' } },
          { title: { en: 'Modernization', bn: 'আধুনিকায়ন' }, desc: { en: 'Impact of technology on culture.', bn: 'সংস্কৃতির ওপর প্রযুক্তির প্রভাব।' } }
        ] 
      },
      { 
        id: 'b7', 
        title: { en: 'Chapter 7: Socialisation', bn: 'অধ্যায় ৭: সামাজিকীকরণ' }, 
        desc: { en: 'Process of socialization and society.', bn: 'সামাজিকীকরণের প্রক্রিয়া এবং সমাজ।' }, 
        topics: [
          { title: { en: 'Family', bn: 'পরিবার' }, desc: { en: 'Role of family in socialization.', bn: 'সামাজিকীকরণে পরিবারের ভূমিকা।' } },
          { title: { en: 'Peer Group', bn: 'সহপাঠী' }, desc: { en: 'Influence of friends and peers.', bn: 'বন্ধু এবং সহপাঠীদের প্রভাব।' } },
          { title: { en: 'Mass Media', bn: 'গণমাধ্যম' }, desc: { en: 'Role of TV, internet, and newspapers.', bn: 'টিভি, ইন্টারনেট এবং সংবাদপত্রের ভূমিকা।' } }
        ] 
      },
      { 
        id: 'b8', 
        title: { en: 'Chapter 8: Diverse Ethnic Groups in Bangladesh', bn: 'অধ্যায় ৮: বাংলাদেশের বিভিন্ন নৃগোষ্ঠী' }, 
        desc: { en: 'Lifestyles of different ethnic communities.', bn: 'বিভিন্ন নৃগোষ্ঠীর জীবনধারা।' }, 
        topics: [
          { title: { en: 'Chakma', bn: 'চাকমা' }, desc: { en: 'Lifestyle and culture of the Chakma community.', bn: 'চাকমা সম্প্রদায়ের জীবনধারা ও সংস্কৃতি।' } },
          { title: { en: 'Marma', bn: 'মারমা' }, desc: { en: 'Traditions of the Marma people.', bn: 'মারমা জনগণের ঐতিহ্য।' } },
          { title: { en: 'Santal', bn: 'সাঁওতাল' }, desc: { en: 'Culture and festivals of the Santals.', bn: 'সাঁওতালদের সংস্কৃতি ও উৎসব।' } }
        ] 
      },
      { 
        id: 'b9', 
        title: { en: 'Chapter 9: Social Problems in Bangladesh', bn: 'অধ্যায় ৯: বাংলাদেশের সামাজিক সমস্যা' }, 
        desc: { en: 'Addressing social issues and challenges.', bn: 'সামাজিক সমস্যা এবং চ্যালেঞ্জ মোকাবেলা।' }, 
        topics: [
          { title: { en: 'Juvenile Delinquency', bn: 'কিশোর অপরাধ' }, desc: { en: 'Causes and remedies of juvenile crime.', bn: 'কিশোর অপরাধের কারণ ও প্রতিকার।' } },
          { title: { en: 'Drug Addiction', bn: 'মাদকাসক্তি' }, desc: { en: 'Impact of drugs on youth.', bn: 'যুবসমাজের ওপর মাদকের প্রভাব।' } }
        ] 
      },
      { 
        id: 'b10', 
        title: { en: 'Chapter 10: Population and Development in Bangladesh', bn: 'অধ্যায় ১০: বাংলাদেশের জনসংখ্যা ও উন্নয়ন' }, 
        desc: { en: 'Population dynamics and human resources.', bn: 'জনসংখ্যা গতিশীলতা এবং মানব সম্পদ।' }, 
        topics: [
          { title: { en: 'Population Growth', bn: 'জনসংখ্যা বৃদ্ধি' }, desc: { en: 'Trends and control measures.', bn: 'প্রবণতা এবং নিয়ন্ত্রণ ব্যবস্থা।' } },
          { title: { en: 'Human Resource', bn: 'মানব সম্পদ' }, desc: { en: 'Developing skills for economic growth.', bn: 'অর্থনৈতিক প্রবৃদ্ধির জন্য দক্ষতা উন্নয়ন।' } }
        ] 
      },
      { 
        id: 'b11', 
        title: { en: 'Chapter 11: Climate and Disaster Management in Bangladesh', bn: 'অধ্যায় ১১: বাংলাদেশের জলবায়ু ও দুর্যোগ ব্যবস্থাপনা' }, 
        desc: { en: 'Climate change and natural disasters.', bn: 'জলবায়ু পরিবর্তন এবং প্রাকৃতিক দুর্যোগ।' }, 
        topics: [
          { title: { en: 'Global Warming', bn: 'বৈশ্বিক উষ্ণায়ন' }, desc: { en: 'Causes and effects of rising temperatures.', bn: 'তাপমাত্রা বৃদ্ধির কারণ ও প্রভাব।' } },
          { title: { en: 'Cyclones', bn: 'ঘূর্ণিঝড়' }, desc: { en: 'Preparedness and management of cyclones.', bn: 'ঘূর্ণিঝড় প্রস্তুতি ও ব্যবস্থাপনা।' } }
        ] 
      },
      { 
        id: 'b12', 
        title: { en: 'Chapter 12: Natural Resources of Bangladesh', bn: 'অধ্যায় ১২: বাংলাদেশের প্রাকৃতিক সম্পদ' }, 
        desc: { en: 'Forests, rivers, minerals, and industries.', bn: 'বন, নদী, খনিজ এবং শিল্প।' }, 
        topics: [
          { title: { en: 'Forest Resources', bn: 'বনজ সম্পদ' }, desc: { en: 'Types and importance of forests.', bn: 'বনের প্রকারভেদ ও গুরুত্ব।' } },
          { title: { en: 'Mineral Resources', bn: 'খনিজ সম্পদ' }, desc: { en: 'Natural gas, coal, and hard rocks.', bn: 'প্রাকৃতিক গ্যাস, কয়লা এবং কঠিন শিলা।' } }
        ] 
      },
      { 
        id: 'b13', 
        title: { en: 'Chapter 13: Bangladesh and Various Regional and International Associate Organisations', bn: 'অধ্যায় ১৩: বাংলাদেশ এবং বিভিন্ন আঞ্চলিক ও আন্তর্জাতিক সহযোগী সংস্থা' }, 
        desc: { en: 'Role of UN, SAARC, and other organizations.', bn: 'জাতিসংঘ, সার্ক এবং অন্যান্য সংস্থার ভূমিকা।' }, 
        topics: [
          { title: { en: 'UNICEF', bn: 'ইউনিসেফ' }, desc: { en: 'Working for child rights and health.', bn: 'শিশু অধিকার ও স্বাস্থ্য নিয়ে কাজ।' } },
          { title: { en: 'UNESCO', bn: 'ইউনেস্কো' }, desc: { en: 'Promoting education and culture.', bn: 'শিক্ষা ও সংস্কৃতির প্রসার।' } },
          { title: { en: 'SAARC', bn: 'সার্ক' }, desc: { en: 'Regional cooperation in South Asia.', bn: 'দক্ষিণ এশিয়ায় আঞ্চলিক সহযোগিতা।' } }
        ] 
      },
    ]
  },
  {
    id: 'bangla',
    name: { en: 'Bangla', bn: 'বাংলা' },
    icon: Languages,
    color: 'text-red-400', bg: 'bg-red-400/10',
    desc: { en: 'Literature and Grammar.', bn: 'সাহিত্য এবং ব্যাকরণ।' },
    chapters: [
      { 
        id: 'bn1', 
        title: { en: 'Prose 1: Otithir Sriti', bn: 'গদ্য ১: অতিথির স্মৃতি' }, 
        desc: { en: 'Story by Sarat Chandra Chattopadhyay.', bn: 'শরৎচন্দ্র চট্টোপাধ্যায় রচিত গল্প।' }, 
        topics: [
          { title: { en: 'Summary', bn: 'মূলভাব' }, desc: { en: 'A touching story about the bond between a man and a dog.', bn: 'মানুষ এবং কুকুরের মধ্যে সম্পর্কের একটি হৃদয়স্পর্শী গল্প।' } },
          { title: { en: 'Animal Rights', bn: 'প্রাণী অধিকার' }, desc: { en: 'Compassion towards animals.', bn: 'প্রাণীদের প্রতি সহানুভূতি।' } }
        ] 
      },
      { 
        id: 'bn2', 
        title: { en: 'Prose 2: Pore Pawa', bn: 'গদ্য ২: পড়ে পাওয়া' }, 
        desc: { en: 'Story by Bibhutibhushan Bandyopadhyay.', bn: 'বিভূতিভূষণ বন্দ্যোপাধ্যায় রচিত গল্প।' }, 
        topics: [
          { title: { en: 'Honesty', bn: 'সততা' }, desc: { en: 'The honesty displayed by the children.', bn: 'শিশুদের প্রদর্শিত সততা।' } },
          { title: { en: 'Responsibility', bn: 'দায়িত্ববোধ' }, desc: { en: 'Taking responsibility for found objects.', bn: 'কুড়িয়ে পাওয়া জিনিসের দায়িত্ব নেওয়া।' } }
        ] 
      },
      { 
        id: 'bn3', 
        title: { en: 'Prose 3: Bhab O Kaj', bn: 'গদ্য ৩: ভাব ও কাজ' }, 
        desc: { en: 'Essay by Kazi Nazrul Islam.', bn: 'কাজী নজরুল ইসলাম রচিত প্রবন্ধ।' }, 
        topics: [
          { title: { en: 'Action vs Talk', bn: 'ভাব ও কাজ' }, desc: { en: 'The difference between thinking and doing.', bn: 'চিন্তা এবং কাজের মধ্যে পার্থক্য।' } },
          { title: { en: 'Patriotism', bn: 'দেশপ্রেম' }, desc: { en: 'Working for the country.', bn: 'দেশের জন্য কাজ করা।' } }
        ] 
      },
      { 
        id: 'bn4', 
        title: { en: 'Prose 4: Library', bn: 'গদ্য ৪: লাইব্রেরি' }, 
        desc: { en: 'Essay by Motahar Hossain Chowdhury.', bn: 'মোতাহের হোসেন চৌধুরী রচিত প্রবন্ধ।' }, 
        topics: [
          { title: { en: 'Knowledge', bn: 'জ্ঞান' }, desc: { en: 'Libraries as centers of knowledge.', bn: 'জ্ঞান চর্চার কেন্দ্র হিসেবে লাইব্রেরি।' } },
          { title: { en: 'Self-education', bn: 'স্বশিক্ষায়' }, desc: { en: 'Role of libraries in self-education.', bn: 'স্বশিক্ষায় লাইব্রেরির ভূমিকা।' } }
        ] 
      },
      { 
        id: 'bn5', 
        title: { en: 'Prose 5: Toilochitrer Vut', bn: 'গদ্য ৫: তৈলচিত্রের ভূত' }, 
        desc: { en: 'Story by Manik Bandyopadhyay.', bn: 'মানিক বন্দ্যোপাধ্যায় রচিত গল্প।' }, 
        topics: [
          { title: { en: 'Superstition', bn: 'কুসংস্কার' }, desc: { en: 'Belief in ghosts vs scientific explanation.', bn: 'ভূতে বিশ্বাস বনাম বৈজ্ঞানিক ব্যাখ্যা।' } },
          { title: { en: 'Science', bn: 'বিজ্ঞান' }, desc: { en: 'Using reason to solve mysteries.', bn: 'রহস্য সমাধানে যুক্তির ব্যবহার।' } }
        ] 
      },
      { 
        id: 'bn6', 
        title: { en: 'Prose 6: Sukhi Manush', bn: 'গদ্য ৬: সুখী মানুষ' }, 
        desc: { en: 'Play by Momtazuddin Ahmed.', bn: 'মমতাজউদ্দীন আহমদ রচিত নাটিকা।' }, 
        topics: [
          { title: { en: 'Happiness', bn: 'সুখ' }, desc: { en: 'True happiness lies in contentment.', bn: 'তৃপ্তির মধ্যেই প্রকৃত সুখ।' } },
          { title: { en: 'Greed', bn: 'লোভ' }, desc: { en: 'The consequences of greed.', bn: 'লোভের পরিণাম।' } }
        ] 
      },
      { 
        id: 'bn7', 
        title: { en: 'Prose 7: Shilpokalar Nana Dik', bn: 'গদ্য ৭: শিল্পকলার নানা দিক' }, 
        desc: { en: 'Essay by Mustafa Monwar.', bn: 'মুস্তাফা মনোয়ার রচিত প্রবন্ধ।' }, 
        topics: [
          { title: { en: 'Art Appreciation', bn: 'শিল্পকলা' }, desc: { en: 'Understanding different forms of art.', bn: 'শিল্পের বিভিন্ন রূপ বোঝা।' } },
          { title: { en: 'Aesthetics', bn: 'নান্দনিকতা' }, desc: { en: 'The beauty in art and life.', bn: 'শিল্প ও জীবনে সৌন্দর্য।' } }
        ] 
      },
      { 
        id: 'bn8', 
        title: { en: 'Prose 8: Mongdur Pothe', bn: 'গদ্য ৮: মঙ্গডুর পথে' }, 
        desc: { en: 'Travelogue by Bipradash Barua.', bn: 'বিপ্রদাশ বড়ুয়া রচিত ভ্রমণকাহিনি।' }, 
        topics: [
          { title: { en: 'Travel', bn: 'ভ্রমণ' }, desc: { en: 'Experiences in Myanmar.', bn: 'মিয়ানমারে ভ্রমণের অভিজ্ঞতা।' } },
          { title: { en: 'Culture', bn: 'সংস্কৃতি' }, desc: { en: 'Food and lifestyle of the people.', bn: 'মানুষের খাবার ও জীবনধারা।' } }
        ] 
      },
      { 
        id: 'bn9', 
        title: { en: 'Prose 9: Bangla Noboborsho', bn: 'গদ্য ৯: বাংলা নববর্ষ' }, 
        desc: { en: 'Essay by Shamsuzzaman Khan.', bn: 'শামসুজ্জামান খান রচিত প্রবন্ধ।' }, 
        topics: [
          { title: { en: 'Tradition', bn: 'ঐতিহ্য' }, desc: { en: 'History of Bengali New Year.', bn: 'বাংলা নববর্ষের ইতিহাস।' } },
          { title: { en: 'Celebration', bn: 'উদযাপন' }, desc: { en: 'Mangal Shobhajatra and fairs.', bn: 'মঙ্গল শোভাযাত্রা ও মেলা।' } }
        ] 
      },
      { 
        id: 'bn10', 
        title: { en: 'Prose 10: Bangla Vashar Jonmokotha', bn: 'গদ্য ১০: বাংলা ভাষার জন্মকথা' }, 
        desc: { en: 'Essay by Humayun Azad.', bn: 'হুমায়ুন আজাদ রচিত প্রবন্ধ।' }, 
        topics: [
          { title: { en: 'Language Origin', bn: 'ভাষার উৎপত্তি' }, desc: { en: 'Evolution of the Bangla language.', bn: 'বাংলা ভাষার বিবর্তন।' } },
          { title: { en: 'History', bn: 'ইতিহাস' }, desc: { en: 'From Indo-European to Bangla.', bn: 'ইন্দো-ইউরোপীয় থেকে বাংলা।' } }
        ] 
      },
      { 
        id: 'bn11', 
        title: { en: 'Prose 11: Gono-ovvutthaner Kotha', bn: 'গদ্য ১১: গণঅভ্যুত্থানের কথা' }, 
        desc: { en: 'Compiled essay.', bn: 'সংকলিত প্রবন্ধ।' }, 
        topics: [
          { title: { en: '1969 Uprising', bn: '১৯৬৯-এর গণঅভ্যুত্থান' }, desc: { en: 'The mass movement against tyranny.', bn: 'স্বৈরাচারের বিরুদ্ধে গণআন্দোলন।' } },
          { title: { en: 'Martyrs', bn: 'শহীদ' }, desc: { en: 'Sacrifice of Asad and others.', bn: 'আসাদ ও অন্যদের আত্মত্যাগ।' } }
        ] 
      },
      { 
        id: 'bn12', 
        title: { en: 'Poetry 1: Manobdhormo', bn: 'কবিতা ১: মানবধর্ম' }, 
        desc: { en: 'Poem by Lalon Shah.', bn: 'লালন শাহ রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Humanity', bn: 'মানবধর্ম' }, desc: { en: 'Humanity is the highest religion.', bn: 'মনুষ্যত্বই পরম ধর্ম।' } },
          { title: { en: 'Equality', bn: 'সাম্য' }, desc: { en: 'No distinction of caste or creed.', bn: 'জাত-পাতের ভেদাভেদ নেই।' } }
        ] 
      },
      { 
        id: 'bn13', 
        title: { en: 'Poetry 2: Bongovumir Proti', bn: 'কবিতা ২: বঙ্গভূমির প্রতি' }, 
        desc: { en: 'Poem by Michael Madhusudan Dutt.', bn: 'মাইকেল মধুসূদন দত্ত রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Patriotism', bn: 'দেশপ্রেম' }, desc: { en: 'Deep love for the motherland.', bn: 'স্বদেশের প্রতি গভীর ভালোবাসা।' } },
          { title: { en: 'Immortality', bn: 'অমরত্ব' }, desc: { en: 'Desire to be remembered by the country.', bn: 'দেশের মানুষের মনে বেঁচে থাকার আকাঙ্ক্ষা।' } }
        ] 
      },
      { 
        id: 'bn14', 
        title: { en: 'Poetry 3: Prarthona', bn: 'কবিতা ৩: প্রার্থনা' }, 
        desc: { en: 'Poem by Kaykobad.', bn: 'কায়কোবাদ রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Devotion', bn: 'ভক্তি' }, desc: { en: 'Prayer to the Almighty.', bn: 'স্রষ্টার প্রতি প্রার্থনা।' } },
          { title: { en: 'Gratitude', bn: 'কৃতজ্ঞতা' }, desc: { en: 'Thanking God for his blessings.', bn: 'স্রষ্টার দানের জন্য কৃতজ্ঞতা।' } }
        ] 
      },
      { 
        id: 'bn15', 
        title: { en: 'Poetry 4: Dui Bigha Jomi', bn: 'কবিতা ৪: দুই বিঘা জমি' }, 
        desc: { en: 'Poem by Rabindranath Tagore.', bn: 'রবীন্দ্রনাথ ঠাকুর রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Exploitation', bn: 'শোষণ' }, desc: { en: 'The rich exploiting the poor.', bn: 'ধনী দ্বারা গরিবের শোষণ।' } },
          { title: { en: 'Injustice', bn: 'অবিচার' }, desc: { en: 'The plight of Upen.', bn: 'উপেনের দুর্দশা।' } }
        ] 
      },
      { 
        id: 'bn16', 
        title: { en: 'Poetry 5: Pache Loke Kichu Bole', bn: 'কবিতা ৫: পাছে লোকে কিছু বলে' }, 
        desc: { en: 'Poem by Kamini Roy.', bn: 'কামিনী রায় রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Hesitation', bn: 'সংকোচ' }, desc: { en: 'Overcoming fear of criticism.', bn: 'সমালোচনার ভয় জয় করা।' } },
          { title: { en: 'Self-confidence', bn: 'আত্মবিশ্বাস' }, desc: { en: 'Believing in oneself.', bn: 'নিজের ওপর বিশ্বাস রাখা।' } }
        ] 
      },
      { 
        id: 'bn17', 
        title: { en: 'Poetry 6: Baburer Mohotto', bn: 'কবিতা ৬: বাবুরের মহত্ত্ব' }, 
        desc: { en: 'Poem by Kalidas Roy.', bn: 'কালিদাস রায় রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Greatness', bn: 'মহত্ত্ব' }, desc: { en: 'The noble character of Emperor Babur.', bn: 'সম্রাট বাবরের মহৎ চরিত্র।' } },
          { title: { en: 'Forgiveness', bn: 'ক্ষমা' }, desc: { en: 'Forgiving the assassin.', bn: 'ঘাতককে ক্ষমা করা।' } }
        ] 
      },
      { 
        id: 'bn18', 
        title: { en: 'Poetry 7: Nari', bn: 'কবিতা ৭: নারী' }, 
        desc: { en: 'Poem by Kazi Nazrul Islam.', bn: 'কাজী নজরুল ইসলাম রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Gender Equality', bn: 'নারী-পুরুষ সমতা' }, desc: { en: 'Equal contribution of men and women.', bn: 'নারী ও পুরুষের সমান অবদান।' } },
          { title: { en: 'Respect', bn: 'শ্রদ্ধা' }, desc: { en: 'Respecting women\'s role in civilization.', bn: 'সভ্যতায় নারীর ভূমিকার প্রতি শ্রদ্ধা।' } }
        ] 
      },
      { 
        id: 'bn19', 
        title: { en: 'Poetry 8: Abar Asibo Fire', bn: 'কবিতা ৮: আবার আসিব ফিরে' }, 
        desc: { en: 'Poem by Jibanananda Das.', bn: 'জীবনানন্দ দাশ রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Rebirth', bn: 'পুনর্জন্ম' }, desc: { en: 'Desire to return to Bengal after death.', bn: 'মৃত্যুর পর বাংলায় ফিরে আসার আকাঙ্ক্ষা।' } },
          { title: { en: 'Nature', bn: 'প্রকৃতি' }, desc: { en: 'Love for the natural beauty of Bengal.', bn: 'বাংলার প্রকৃতির প্রতি ভালোবাসা।' } }
        ] 
      },
      { 
        id: 'bn20', 
        title: { en: 'Poetry 9: Rupai', bn: 'কবিতা ৯: রূপাই' }, 
        desc: { en: 'Poem by Jasimuddin.', bn: 'জসীমউদ্দীন রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Rural Beauty', bn: 'গ্রামীণ সৌন্দর্য' }, desc: { en: 'Description of a village boy.', bn: 'এক গ্রাম্য বালকের বর্ণনা।' } },
          { title: { en: 'Culture', bn: 'সংস্কৃতি' }, desc: { en: 'Rural traditions and lifestyle.', bn: 'গ্রামীণ ঐতিহ্য ও জীবনধারা।' } }
        ] 
      },
      { 
        id: 'bn21', 
        title: { en: 'Poetry 10: Nodir Shopno', bn: 'কবিতা ১০: নদীর স্বপ্ন' }, 
        desc: { en: 'Poem by Buddhadeb Basu.', bn: 'বুদ্ধদেব বসু রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Dreams', bn: 'স্বপ্ন' }, desc: { en: 'A child\'s dream of a river journey.', bn: 'নদী ভ্রমণের স্বপ্ন।' } },
          { title: { en: 'Imagination', bn: 'কল্পনা' }, desc: { en: 'The power of imagination.', bn: 'কল্পনার শক্তি।' } }
        ] 
      },
      { 
        id: 'bn22', 
        title: { en: 'Poetry 11: Jago Tobe Aronno Konnara', bn: 'কবিতা ১১: জাগো তবে অরণ্য কন্যারা' }, 
        desc: { en: 'Poem by Sufia Kamal.', bn: 'সুফিয়া কামাল রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Awakening', bn: 'জাগরণ' }, desc: { en: 'Call for women to wake up.', bn: 'নারীদের জেগে ওঠার আহ্বান।' } },
          { title: { en: 'Empowerment', bn: 'ক্ষমতায়ন' }, desc: { en: 'Women\'s role in society.', bn: 'সমাজে নারীর ভূমিকা।' } }
        ] 
      },
      { 
        id: 'bn23', 
        title: { en: 'Poetry 12: Prarthi', bn: 'কবিতা ১২: প্রার্থী' }, 
        desc: { en: 'Poem by Sukanta Bhattacharya.', bn: 'সুকান্ত ভট্টাচার্য রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Hope', bn: 'আশা' }, desc: { en: 'Hope for a livable world.', bn: 'বাসযোগ্য পৃথিবীর প্রত্যাশা।' } },
          { title: { en: 'Future', bn: 'ভবিষ্যৎ' }, desc: { en: 'Leaving a better world for the newborn.', bn: 'নবজাতকের জন্য সুন্দর পৃথিবী রেখে যাওয়া।' } }
        ] 
      },
      { 
        id: 'bn24', 
        title: { en: 'Poetry 13: Ekusher Gaan', bn: 'কবিতা ১৩: একুশের গান' }, 
        desc: { en: 'Poem by Abdul Gaffar Chowdhury.', bn: 'আবদুল গাফফার চৌধুরী রচিত কবিতা।' }, 
        topics: [
          { title: { en: 'Language Movement', bn: 'ভাষা আন্দোলন' }, desc: { en: 'Remembering the martyrs of 1952.', bn: '১৯৫২ সালের শহীদদের স্মরণ।' } },
          { title: { en: 'Protest', bn: 'প্রতিবাদ' }, desc: { en: 'Standing against oppression.', bn: 'নিপীড়নের বিরুদ্ধে প্রতিবাদ।' } }
        ] 
      },
      { 
        id: 'bn25', 
        title: { en: 'Anandapath 1: Kaktarua', bn: 'আনন্দপাঠ ১: কাকতাড়ুয়া' }, 
        desc: { en: 'Story by Satyajit Ray.', bn: 'সত্যজিৎ রায় রচিত গল্প।' }, 
        topics: [
          { title: { en: 'Mystery', bn: 'রহস্য' }, desc: { en: 'A mysterious scarecrow.', bn: 'এক রহস্যময় কাকতাড়ুয়া।' } },
          { title: { en: 'Suspense', bn: 'উত্তেজনা' }, desc: { en: 'The thrill of the story.', bn: 'গল্পের উত্তেজনা।' } }
        ] 
      },
      { 
        id: 'bn26', 
        title: { en: 'Anandapath 2: Noya Potton', bn: 'আনন্দপাঠ ২: নয়া পত্তন' }, 
        desc: { en: 'Story by Zahir Raihan.', bn: 'জহির রায়হান রচিত গল্প।' }, 
        topics: [
          { title: { en: 'Social Change', bn: 'সামাজিক পরিবর্তন' }, desc: { en: 'Changing social dynamics.', bn: 'পরিবর্তিত সামাজিক প্রেক্ষাপট।' } },
          { title: { en: 'Struggle', bn: 'সংগ্রাম' }, desc: { en: 'Struggle for existence.', bn: 'অস্তিত্বের সংগ্রাম।' } }
        ] 
      },
      { 
        id: 'bn27', 
        title: { en: 'Anandapath 3: Homeopathy, Allopathy', bn: 'আনন্দপাঠ ৩: হোমিওপ্যাথি, এ্যালোপ্যাথি' }, 
        desc: { en: 'Story by Hasan Azizul Huq.', bn: 'হাসান আজিজুল হক রচিত গল্প।' }, 
        topics: [
          { title: { en: 'Medical Systems', bn: 'চিকিৎসা পদ্ধতি' }, desc: { en: 'Comparison of treatment methods.', bn: 'চিকিৎসা পদ্ধতির তুলনা।' } },
          { title: { en: 'Rural Life', bn: 'গ্রামীণ জীবন' }, desc: { en: 'Health issues in rural areas.', bn: 'গ্রামাঞ্চলের স্বাস্থ্য সমস্যা।' } }
        ] 
      },
      { 
        id: 'bn28', 
        title: { en: 'Anandapath 4: David Copperfield', bn: 'আনন্দপাঠ ৪: ডেভিড কপারফিল্ড' }, 
        desc: { en: 'Translation of Charles Dickens by Akhtaruzzaman Elias.', bn: 'চার্লস ডিকেন্সের রচনা, অনুবাদ: আখতারুজ্জামান ইলিয়াস।' }, 
        topics: [
          { title: { en: 'Childhood', bn: 'শৈশব' }, desc: { en: 'David\'s early life.', bn: 'ডেভিডের শৈশব।' } },
          { title: { en: 'Struggle', bn: 'সংগ্রাম' }, desc: { en: 'Overcoming hardships.', bn: 'কষ্ট জয় করা।' } }
        ] 
      },
      { 
        id: 'bn29', 
        title: { en: 'Anandapath 5: Mukti', bn: 'আনন্দপাঠ ৫: মুক্তি' }, 
        desc: { en: 'Translation of Alex Haley by Geeti Sen.', bn: 'অ্যালেক্স হ্যালি রচিত, অনুবাদ: গীতি সেন।' }, 
        topics: [
          { title: { en: 'Freedom', bn: 'মুক্তি' }, desc: { en: 'The struggle for freedom.', bn: 'মুক্তির সংগ্রাম।' } },
          { title: { en: 'History', bn: 'ইতিহাস' }, desc: { en: 'Roots and ancestry.', bn: 'শেকড় এবং পূর্বপুরুষ।' } }
        ] 
      },
      { 
        id: 'bn30', 
        title: { en: 'Anandapath 6: Filistiner Chithi', bn: 'আনন্দপাঠ ৬: ফিলিস্তিনের চিঠি' }, 
        desc: { en: 'Translation of Ghassan Kanafani by Manabendra Bandyopadhyay.', bn: 'ঘাসান কানাফানি রচিত, অনুবাদ: মানবেন্দ্র বন্দ্যোপাধ্যায়।' }, 
        topics: [
          { title: { en: 'Palestine', bn: 'ফিলিস্তিন' }, desc: { en: 'The plight of Palestinians.', bn: 'ফিলিস্তিনিদের দুর্দশা।' } },
          { title: { en: 'Resistance', bn: 'প্রতিরোধ' }, desc: { en: 'Letters from the resistance.', bn: 'প্রতিরোধের চিঠি।' } }
        ] 
      },
      { 
        id: 'bn31', 
        title: { en: 'Anandapath 7: Tirondaj', bn: 'আনন্দপাঠ ৭: তিরন্দাজ' }, 
        desc: { en: 'Story by Jogindranath Sarkar.', bn: 'যোগীন্দ্রনাথ সরকার রচিত গল্প।' }, 
        topics: [
          { title: { en: 'Skill', bn: 'দক্ষতা' }, desc: { en: 'The art of archery.', bn: 'তীরন্দাজির কৌশল।' } },
          { title: { en: 'Focus', bn: 'মনোযোগ' }, desc: { en: 'Importance of concentration.', bn: 'মনোযোগের গুরুত্ব।' } }
        ] 
      },
      { 
        id: 'bn32', 
        title: { en: 'Anandapath 8: Mansingh O Isa Khan', bn: 'আনন্দপাঠ ৮: মানসিংহ ও ঈসা খাঁ' }, 
        desc: { en: 'Play by Ibrahim Khan.', bn: 'ইব্রাহীম খাঁ রচিত নাটক।' }, 
        topics: [
          { title: { en: 'History', bn: 'ইতিহাস' }, desc: { en: 'Historical conflict in Bengal.', bn: 'বাংলার ঐতিহাসিক সংঘাত।' } },
          { title: { en: 'Valour', bn: 'বীরত্ব' }, desc: { en: 'Bravery of Isa Khan.', bn: 'ঈসা খাঁর বীরত্ব।' } }
        ] 
      },
      { 
        id: 'bn33', 
        title: { en: 'Anandapath 9: Kabuler Sesh Prohore', bn: 'আনন্দপাঠ ৯: কাবুলের শেষ প্রহরে' }, 
        desc: { en: 'Travelogue by Syed Mujtaba Ali.', bn: 'সৈয়দ মুজতবা আলী রচিত ভ্রমণকাহিনি।' }, 
        topics: [
          { title: { en: 'Travel', bn: 'ভ্রমণ' }, desc: { en: 'Journey to Kabul.', bn: 'কাবুল ভ্রমণ।' } },
          { title: { en: 'Observation', bn: 'পর্যবেক্ষণ' }, desc: { en: 'Observations of Afghan life.', bn: 'আফগান জীবনের পর্যবেক্ষণ।' } }
        ] 
      },
    ]
  },
  {
    id: 'bangla2nd',
    name: { en: 'Bangla 2nd Paper', bn: 'বাংলা ২য় পত্র' },
    icon: Languages,
    color: 'text-rose-400', bg: 'bg-rose-400/10',
    desc: { en: 'Grammar and Composition.', bn: 'বাংলা ব্যাকরণ ও নির্মিতি।' },
    chapters: [
      { 
        id: 'b2_1', 
        title: { en: 'Chapter 1: Language', bn: 'প্রথম পরিচ্ছেদ: ভাষা' }, 
        desc: { en: 'Language, mother tongue, state language, and dialects.', bn: 'ভাষা, মাতৃভাষা, রাষ্ট্রভাষা, সাধু ও চলিত রীতির পার্থক্য।' }, 
        topics: [
          { title: { en: 'Mother Tongue', bn: 'মাতৃভাষা' }, desc: { en: 'Importance of mother language.', bn: 'মাতৃভাষার গুরুত্ব।' } },
          { title: { en: 'Dialects', bn: 'আঞ্চলিক ভাষা' }, desc: { en: 'Variations of language in different regions.', bn: 'বিভিন্ন অঞ্চলের ভাষার বৈচিত্র্য।' } }
        ] 
      },
      { 
        id: 'b2_2', 
        title: { en: 'Chapter 2: Sound and Letter', bn: 'দ্বিতীয় পরিচ্ছেদ: ধ্বনি ও বর্ণ' }, 
        desc: { en: 'Sounds, letters, and pronunciation rules.', bn: 'ধ্বনি ও বর্ণ, ম-ফলা ও ব-ফলার উচ্চারণ।' }, 
        topics: [
          { title: { en: 'Vowels & Consonants', bn: 'স্বরবর্ণ ও ব্যঞ্জনবর্ণ' }, desc: { en: 'Classification of sounds.', bn: 'ধ্বনির শ্রেণিবিন্যাস।' } },
          { title: { en: 'Pronunciation', bn: 'উচ্চারণ' }, desc: { en: 'Rules of correct pronunciation.', bn: 'শুদ্ধ উচ্চারণের নিয়ম।' } }
        ] 
      },
      { 
        id: 'b2_3', 
        title: { en: 'Chapter 3: Sandhi', bn: 'তৃতীয় পরিচ্ছেদ: সন্ধি' }, 
        desc: { en: 'Rules of Sandhi and Visarga Sandhi.', bn: 'সন্ধি এবং বিসর্গ সন্ধি।' }, 
        topics: [
          { title: { en: 'Swara Sandhi', bn: 'স্বরসন্ধি' }, desc: { en: 'Combination of vowel sounds.', bn: 'স্বরধ্বনির মিলন।' } },
          { title: { en: 'Byanjon Sandhi', bn: 'ব্যঞ্জনসন্ধি' }, desc: { en: 'Combination of consonant sounds.', bn: 'ব্যঞ্জনধ্বনির মিলন।' } }
        ] 
      },
      { 
        id: 'b2_4', 
        title: { en: 'Chapter 4: Word and Term', bn: 'চতুর্থ পরিচ্ছেদ: শব্দ ও পদ' }, 
        desc: { en: 'Gender, number, noun, pronoun, verb, and tense.', bn: 'লিঙ্গান্তর, বচন, বিশেষ্য, সর্বনাম, ধাতু, ক্রিয়াপদ ও ক্রিয়ার কাল।' }, 
        topics: [
          { title: { en: 'Parts of Speech', bn: 'পদ প্রকরণ' }, desc: { en: 'Noun, Pronoun, Adjective, Verb, Adverb.', bn: 'বিশেষ্য, বিশেষণ, সর্বনাম, অব্যয়, ক্রিয়া।' } },
          { title: { en: 'Tense', bn: 'কাল' }, desc: { en: 'Present, Past, and Future tense.', bn: 'বর্তমান, অতীত ও ভবিষ্যৎ কাল।' } }
        ] 
      },
      { 
        id: 'b2_5', 
        title: { en: 'Chapter 5: Word Formation', bn: 'পঞ্চম পরিচ্ছেদ: শব্দগঠন' }, 
        desc: { en: 'Onomatopoeic words, echo words, and word formation.', bn: 'ধ্বনাত্মক শব্দ, অনুকার শব্দ, শব্দদ্বৈত এবং শব্দগঠন।' }, 
        topics: [
          { title: { en: 'Prefix & Suffix', bn: 'উপসর্গ ও অনুসর্গ' }, desc: { en: 'Forming new words.', bn: 'নতুন শব্দ গঠন।' } },
          { title: { en: 'Compounds', bn: 'সমাস' }, desc: { en: 'Compound words.', bn: 'সমাসবদ্ধ শব্দ।' } }
        ] 
      },
      { 
        id: 'b2_6', 
        title: { en: 'Chapter 6: Sentence', bn: 'ষষ্ঠ পরিচ্ছেদ: বাক্য' }, 
        desc: { en: 'Sentence structure, clauses, and types of sentences.', bn: 'বাক্যগঠনের শর্ত, খণ্ডবাক্য, সরল, জটিল ও যৌগিক বাক্য।' }, 
        topics: [
          { title: { en: 'Sentence Structure', bn: 'বাক্য গঠন' }, desc: { en: 'Subject and Predicate.', bn: 'উদ্দেশ্য ও বিধেয়।' } },
          { title: { en: 'Types of Sentences', bn: 'বাক্যের প্রকারভেদ' }, desc: { en: 'Simple, Complex, and Compound sentences.', bn: 'সরল, জটিল ও যৌগিক বাক্য।' } }
        ] 
      },
      { 
        id: 'b2_7', 
        title: { en: 'Chapter 7: Punctuation Marks', bn: 'সপ্তম পরিচ্ছেদ: বিরামচিহ্ন' }, 
        desc: { en: 'Uses of comma, semicolon, colon, and hyphen.', bn: 'বিরামচিহ্ন, কমা, সেমিকোলন, কোলন ও হাইফেনের ব্যবহার।' }, 
        topics: [
          { title: { en: 'Comma & Semicolon', bn: 'কমা ও সেমিকোলন' }, desc: { en: 'Correct usage of pauses.', bn: 'বিরতি চিহ্নের সঠিক ব্যবহার।' } },
          { title: { en: 'Other Marks', bn: 'অন্যান্য চিহ্ন' }, desc: { en: 'Question mark, Exclamation mark, etc.', bn: 'প্রশ্নবোধক, বিস্ময়সূচক ইত্যাদি চিহ্ন।' } }
        ] 
      },
      { 
        id: 'b2_8', 
        title: { en: 'Chapter 8: Spelling', bn: 'অষ্টম পরিচ্ছেদ: বানান' }, 
        desc: { en: 'General rules of spelling.', bn: 'বানান এবং বানানের কয়েকটি সাধারণ নিয়ম।' }, 
        topics: [
          { title: { en: 'Spelling Rules', bn: 'বানানের নিয়ম' }, desc: { en: 'Common spelling mistakes.', bn: 'সাধারণ বানান ভুল।' } },
          { title: { en: 'Natva-Satva Bidhan', bn: 'ণত্ব ও ষত্ব বিধান' }, desc: { en: 'Rules for using N and Sh sounds.', bn: 'ণ এবং ষ ব্যবহারের নিয়ম।' } }
        ] 
      },
      { 
        id: 'b2_9', 
        title: { en: 'Chapter 9: Dictionary', bn: 'নবম পরিচ্ছেদ: অভিধান' }, 
        desc: { en: 'Alphabetical order and headwords.', bn: 'অভিধান, বর্ণানুক্রম এবং ভুক্তি ও শীর্ষ শব্দ।' }, 
        topics: [
          { title: { en: 'Alphabetical Order', bn: 'বর্ণানুক্রম' }, desc: { en: 'Arranging words in order.', bn: 'শব্দ সাজানোর নিয়ম।' } },
          { title: { en: 'Headwords', bn: 'শীর্ষ শব্দ' }, desc: { en: 'Finding words in a dictionary.', bn: 'অভিধানে শব্দ খোঁজা।' } }
        ] 
      },
      { 
        id: 'b2_10', 
        title: { en: 'Chapter 10: Word Meaning', bn: 'দশম পরিচ্ছেদ: শব্দার্থ' }, 
        desc: { en: 'Different meanings, synonyms, antonyms, and idioms.', bn: 'ভিন্ন অর্থে প্রয়োগ, সমার্থক শব্দ, বিপরীতার্থক শব্দ এবং বাগধারা।' }, 
        topics: [
          { title: { en: 'Synonyms', bn: 'সমার্থক শব্দ' }, desc: { en: 'Words with similar meanings.', bn: 'একই অর্থবোধক শব্দ।' } },
          { title: { en: 'Antonyms', bn: 'বিপরীতার্থক শব্দ' }, desc: { en: 'Words with opposite meanings.', bn: 'বিপরীত অর্থবোধক শব্দ।' } }
        ] 
      },
      { 
        id: 'b2_11', 
        title: { en: 'Composition 1: Comprehension', bn: 'নির্মিতি ১: অনুধাবন শক্তি' }, 
        desc: { en: 'Testing comprehension skills.', bn: 'অনুধাবন শক্তি পরীক্ষা।' }, 
        topics: [
          { title: { en: 'Reading', bn: 'পঠন' }, desc: { en: 'Reading passages carefully.', bn: 'অনুচ্ছেদ মনোযোগ দিয়ে পড়া।' } },
          { title: { en: 'Answering', bn: 'উত্তর লিখন' }, desc: { en: 'Answering questions based on the passage.', bn: 'অনুচ্ছেদের ওপর ভিত্তি করে প্রশ্নের উত্তর দেওয়া।' } }
        ] 
      },
      { 
        id: 'b2_12', 
        title: { en: 'Composition 2: Summary and Gist', bn: 'নির্মিতি ২: সারাংশ ও সারমর্ম' }, 
        desc: { en: 'Writing summaries and gists.', bn: 'সারাংশ ও সারমর্ম লিখন।' }, 
        topics: [
          { title: { en: 'Summary', bn: 'সারাংশ' }, desc: { en: 'Summarizing prose.', bn: 'গদ্যের সারাংশ লিখন।' } },
          { title: { en: 'Gist', bn: 'সারমর্ম' }, desc: { en: 'Summarizing poetry.', bn: 'কবিতার সারমর্ম লিখন।' } }
        ] 
      },
      { 
        id: 'b2_13', 
        title: { en: 'Composition 3: Amplification', bn: 'নির্মিতি ৩: ভাব-সম্প্রসারণ' }, 
        desc: { en: 'Expanding the meaning of a given text.', bn: 'ভাব-সম্প্রসারণ।' }, 
        topics: [
          { title: { en: 'Idea Expansion', bn: 'ভাব সম্প্রসারণ' }, desc: { en: 'Elaborating on a proverb or quote.', bn: 'প্রবাদ বা উক্তির ব্যাখ্যা।' } },
          { title: { en: 'Examples', bn: 'উদাহরণ' }, desc: { en: 'Using examples to explain the idea.', bn: 'ধারণাটি ব্যাখ্যা করতে উদাহরণের ব্যবহার।' } }
        ] 
      },
      { 
        id: 'b2_14', 
        title: { en: 'Composition 4: Letter Writing', bn: 'নির্মিতি ৪: পত্র রচনা' }, 
        desc: { en: 'Personal letters, applications, and invitations.', bn: 'ব্যক্তিগত পত্র, আবেদন পত্র এবং নিমন্ত্রণ পত্র।' }, 
        topics: [
          { title: { en: 'Formal Letters', bn: 'আনুষ্ঠানিক পত্র' }, desc: { en: 'Applications to authorities.', bn: 'কর্তৃপক্ষের কাছে আবেদন।' } },
          { title: { en: 'Informal Letters', bn: 'ব্যক্তিগত পত্র' }, desc: { en: 'Letters to friends and family.', bn: 'বন্ধু ও পরিবারের কাছে চিঠি।' } }
        ] 
      },
      { 
        id: 'b2_15', 
        title: { en: 'Composition 5: Essay Writing', bn: 'নির্মিতি ৫: প্রবন্ধ রচনা' }, 
        desc: { en: 'Writing essays on various topics.', bn: 'প্রবন্ধ রচনা (বাংলাদেশের ষড়ঋতু, বাংলা নববর্ষ, বিজয় দিবস ইত্যাদি)।' }, 
        topics: [
          { title: { en: 'Structure', bn: 'কাঠামো' }, desc: { en: 'Introduction, Body, and Conclusion.', bn: 'ভূমিকা, মূল অংশ এবং উপসংহার।' } },
          { title: { en: 'Topics', bn: 'বিষয়বস্তু' }, desc: { en: 'Writing on national and social issues.', bn: 'জাতীয় ও সামাজিক বিষয়ে লেখা।' } }
        ] 
      },
    ]
  },
  {
    id: 'english',
    name: { en: 'English', bn: 'ইংরেজি' },
    icon: BookOpen,
    color: 'text-purple-400', bg: 'bg-purple-400/10',
    desc: { en: 'Reading, Writing, Grammar.', bn: 'পড়া, লেখা, ব্যাকরণ।' },
    chapters: [
      { 
        id: 'e1', 
        title: { en: 'Unit 1: A Glimpse of Our Culture', bn: 'ইউনিট ১: আমাদের সংস্কৃতির এক ঝলক' }, 
        desc: { en: 'Folk song, Nakshi Kantha, ethnic communities, cuisine.', bn: 'লোকগীতি, নকশী কাঁথা, ক্ষুদ্র নৃগোষ্ঠী, খাবার।' }, 
        topics: [
          { title: { en: 'Folk Songs', bn: 'লোকগীতি' }, desc: { en: 'Traditional songs of rural Bangladesh.', bn: 'গ্রামীণ বাংলাদেশের ঐতিহ্যবাহী গান।' } },
          { title: { en: 'Nakshi Kantha', bn: 'নকশী কাঁথা' }, desc: { en: 'Embroidered quilts and their significance.', bn: 'নকশা করা কাঁথা এবং এর গুরুত্ব।' } },
          { title: { en: 'Ethnic Friends', bn: 'ক্ষুদ্র নৃগোষ্ঠী' }, desc: { en: 'Lifestyle of ethnic communities.', bn: 'ক্ষুদ্র নৃগোষ্ঠীর জীবনধারা।' } }
        ] 
      },
      { 
        id: 'e2', 
        title: { en: 'Unit 2: Food and Nutrition', bn: 'ইউনিট ২: খাদ্য ও পুষ্টি' }, 
        desc: { en: 'Good food, kinds of food, daily diet.', bn: 'ভালো খাবার, খাদ্যের প্রকারভেদ, দৈনন্দিন খাদ্যতালিকা।' }, 
        topics: [
          { title: { en: 'Good Food', bn: 'ভালো খাবার' }, desc: { en: 'Definition and importance of nutritious food.', bn: 'পুষ্টিকর খাবারের সংজ্ঞা ও গুরুত্ব।' } },
          { title: { en: 'Balanced Diet', bn: 'সুষম খাদ্য' }, desc: { en: 'Components of a healthy daily diet.', bn: 'স্বাস্থ্যকর দৈনন্দিন খাদ্যতালিকার উপাদান।' } }
        ] 
      },
      { 
        id: 'e3', 
        title: { en: 'Unit 3: Health and Hygiene', bn: 'ইউনিট ৩: স্বাস্থ্য ও পরিচ্ছন্নতা' }, 
        desc: { en: 'Health, hygiene, physical exercise, healthy family.', bn: 'স্বাস্থ্য, পরিচ্ছন্নতা, শারীরিক ব্যায়াম, সুস্থ পরিবার।' }, 
        topics: [
          { title: { en: 'Hygiene', bn: 'পরিচ্ছন্নতা' }, desc: { en: 'Rules of cleanliness for good health.', bn: 'সুস্বাস্থ্যের জন্য পরিষ্কার-পরিচ্ছন্নতার নিয়ম।' } },
          { title: { en: 'Physical Exercise', bn: 'শারীরিক ব্যায়াম' }, desc: { en: 'Benefits of regular exercise.', bn: 'নিয়মিত ব্যায়ামের উপকারিতা।' } }
        ] 
      },
      { 
        id: 'e4', 
        title: { en: 'Unit 4: Check Your References', bn: 'ইউনিট ৪: তথ্যসূত্র যাচাই' }, 
        desc: { en: 'Table of contents, using a dictionary, synonyms, antonyms.', bn: 'সূচিপত্র, অভিধানের ব্যবহার, সমার্থক ও বিপরীত শব্দ।' }, 
        topics: [
          { title: { en: 'Using a Dictionary', bn: 'অভিধানের ব্যবহার' }, desc: { en: 'How to find words and meanings.', bn: 'শব্দ এবং অর্থ খুঁজে বের করার উপায়।' } },
          { title: { en: 'Table of Contents', bn: 'সূচিপত্র' }, desc: { en: 'Navigating a book using the index.', bn: 'সূচি ব্যবহার করে বই পড়া।' } }
        ] 
      },
      { 
        id: 'e5', 
        title: { en: 'Unit 5: Humans and Environment', bn: 'ইউনিট ৫: মানুষ ও পরিবেশ' }, 
        desc: { en: 'Nature, animals, farming, ethnic culture.', bn: 'প্রকৃতি, প্রাণী, কৃষিকাজ, ক্ষুদ্র নৃগোষ্ঠীর সংস্কৃতি।' }, 
        topics: [
          { title: { en: 'The Amazon', bn: 'আমাজন' }, desc: { en: 'The largest rainforest in the world.', bn: 'বিশ্বের বৃহত্তম রেইনফরেস্ট।' } },
          { title: { en: 'Environmental Pollution', bn: 'পরিবেশ দূষণ' }, desc: { en: 'Causes and effects of pollution.', bn: 'দূষণের কারণ ও প্রভাব।' } }
        ] 
      },
      { 
        id: 'e6', 
        title: { en: 'Unit 6: Going on a Trip', bn: 'ইউনিট ৬: ভ্রমণে যাওয়া' }, 
        desc: { en: 'Airport, immigration, boarding, announcements.', bn: 'বিমানবন্দর, ইমিগ্রেশন, বোর্ডিং, ঘোষণা।' }, 
        topics: [
          { title: { en: 'At the Airport', bn: 'বিমানবন্দরে' }, desc: { en: 'Procedures and vocabulary related to air travel.', bn: 'বিমান ভ্রমণ সম্পর্কিত প্রক্রিয়া ও শব্দভাণ্ডার।' } },
          { title: { en: 'Travel Announcements', bn: 'ভ্রমণ ঘোষণা' }, desc: { en: 'Understanding public announcements.', bn: 'পাবলিক ঘোষণা বোঝা।' } }
        ] 
      },
      { 
        id: 'e7', 
        title: { en: 'Unit 7: Occupations at Risk', bn: 'ইউনিট ৭: ঝুঁকিপূর্ণ পেশা' }, 
        desc: { en: 'Pearl divers, river gypsies, refugees.', bn: 'মুক্তা ডুবুরি, বেদে সম্প্রদায়, উদ্বাস্তু।' }, 
        topics: [
          { title: { en: 'River Gypsies', bn: 'বেদে সম্প্রদায়' }, desc: { en: 'Life of the nomadic people of Bangladesh.', bn: 'বাংলাদেশের যাযাবর মানুষের জীবন।' } },
          { title: { en: 'Pearl Divers', bn: 'মুক্তা ডুবুরি' }, desc: { en: 'Risks involved in pearl diving.', bn: 'মুক্তা আহরণে জড়িত ঝুঁকি।' } }
        ] 
      },
      { 
        id: 'e8', 
        title: { en: 'Unit 8: News! News! News!', bn: 'ইউনিট ৮: খবর! খবর! খবর!' }, 
        desc: { en: 'What is news, first newspaper, TV news report.', bn: 'খবর কী, প্রথম সংবাদপত্র, টিভি সংবাদ প্রতিবেদন।' }, 
        topics: [
          { title: { en: 'What is News?', bn: 'খবর কী?' }, desc: { en: 'Definition and characteristics of news.', bn: 'খবরের সংজ্ঞা ও বৈশিষ্ট্য।' } },
          { title: { en: 'TV Reports', bn: 'টিভি প্রতিবেদন' }, desc: { en: 'Structure of a television news report.', bn: 'টেলিভিশন সংবাদ প্রতিবেদনের কাঠামো।' } }
        ] 
      },
      { 
        id: 'e9', 
        title: { en: 'Unit 9: Things That Have Changed Our Lives', bn: 'ইউনিট ৯: যেসব জিনিস আমাদের জীবন বদলে দিয়েছে' }, 
        desc: { en: 'The wheel, trains, aircraft, paper.', bn: 'চাকা, ট্রেন, বিমান, কাগজ।' }, 
        topics: [
          { title: { en: 'The Wheel', bn: 'চাকা' }, desc: { en: 'Invention and impact of the wheel.', bn: 'চাকার আবিষ্কার ও প্রভাব।' } },
          { title: { en: 'Paper', bn: 'কাগজ' }, desc: { en: 'History and importance of paper.', bn: 'কাগজের ইতিহাস ও গুরুত্ব।' } }
        ] 
      },
      { 
        id: 'e10', 
        title: { en: 'Unit 10: Fables', bn: 'ইউনিট ১০: নীতিকথা' }, 
        desc: { en: 'The Truthful Dove, A Summer Story.', bn: 'সত্যবাদী ঘুঘু, গ্রীষ্মের গল্প।' }, 
        topics: [
          { title: { en: 'The Truthful Dove', bn: 'সত্যবাদী ঘুঘু' }, desc: { en: 'A story about honesty and integrity.', bn: 'সততা ও নিষ্ঠার গল্প।' } },
          { title: { en: 'Moral Lessons', bn: 'নৈতিক শিক্ষা' }, desc: { en: 'Learning values through stories.', bn: 'গল্পের মাধ্যমে মূল্যবোধ শেখা।' } }
        ] 
      },
      { 
        id: 'e11', 
        title: { en: 'Unit 11: Women’s Role in Uprisings', bn: 'ইউনিট ১১: অভ্যুত্থানে নারীর ভূমিকা' }, 
        desc: { en: 'Women in freedom struggles and movements.', bn: 'স্বাধীনতা সংগ্রাম ও আন্দোলনে নারীর ভূমিকা।' }, 
        topics: [
          { title: { en: 'Begum Rokeya', bn: 'বেগম রোকেয়া' }, desc: { en: 'Pioneer of women\'s education.', bn: 'নারী শিক্ষার অগ্রদূত।' } },
          { title: { en: 'Women in 1971', bn: '১৯৭১-এ নারী' }, desc: { en: 'Contribution of women in the Liberation War.', bn: 'মুক্তিযুদ্ধে নারীদের অবদান।' } }
        ] 
      },
    ]
  },
  {
    id: 'ict',
    name: { en: 'Information and Communication Technology', bn: 'তথ্য ও যোগাযোগ প্রযুক্তি' },
    icon: Monitor,
    color: 'text-cyan-400', bg: 'bg-cyan-400/10',
    desc: { en: 'Information & Communication Tech.', bn: 'তথ্য ও যোগাযোগ প্রযুক্তি।' },
    chapters: [
      { 
        id: 'i1', 
        title: { en: 'Chapter 1: The Importance of Information & Communication Technology', bn: 'অধ্যায় ১: তথ্য ও যোগাযোগ প্রযুক্তির গুরুত্ব' }, 
        desc: { en: 'Role of ICT in daily life, job creation, and business.', bn: 'দৈনন্দিন জীবনে, কর্মসংস্থান সৃষ্টিতে এবং ব্যবসায় আইসিটির ভূমিকা।' }, 
        topics: [
          { title: { en: 'ICT in Daily Life', bn: 'দৈনন্দিন জীবনে আইসিটি' }, desc: { en: 'Uses of technology in everyday activities.', bn: 'প্রতিদিনের কাজে প্রযুক্তির ব্যবহার।' } },
          { title: { en: 'Employment', bn: 'কর্মসংস্থান' }, desc: { en: 'Creating jobs through ICT.', bn: 'আইসিটির মাধ্যমে কর্মসংস্থান সৃষ্টি।' } }
        ] 
      },
      { 
        id: 'i2', 
        title: { en: 'Chapter 2: Computer Network', bn: 'অধ্যায় ২: কম্পিউটার নেটওয়ার্ক' }, 
        desc: { en: 'Network topologies, devices, and uses.', bn: 'নেটওয়ার্ক টপোলজি, ডিভাইস এবং ব্যবহার।' }, 
        topics: [
          { title: { en: 'Topologies', bn: 'টপোলজি' }, desc: { en: 'Bus, Ring, Star, Tree, and Mesh topologies.', bn: 'বাস, রিং, স্টার, ট্রি এবং মেশ টপোলজি।' } },
          { title: { en: 'Network Devices', bn: 'নেটওয়ার্ক ডিভাইস' }, desc: { en: 'Router, Switch, Hub, and Modem.', bn: 'রাউটার, সুইচ, হাব এবং মডেম।' } }
        ] 
      },
      { 
        id: 'i3', 
        title: { en: 'Chapter 3: Safe and Ethical Use of Information & Communication Technology', bn: 'অধ্যায় ৩: তথ্য ও যোগাযোগ প্রযুক্তির নিরাপদ ও নৈতিক ব্যবহার' }, 
        desc: { en: 'Cybersecurity, malware, hacking, and cybercrime.', bn: 'সাইবার নিরাপত্তা, ম্যালওয়্যার, হ্যাকিং এবং সাইবার অপরাধ।' }, 
        topics: [
          { title: { en: 'Malware', bn: 'ম্যালওয়্যার' }, desc: { en: 'Viruses, worms, and trojan horses.', bn: 'ভাইরাস, ওয়ার্ম এবং ট্রোজান হর্স।' } },
          { title: { en: 'Cyber Crime', bn: 'সাইবার অপরাধ' }, desc: { en: 'Hacking, plagiarism, and online fraud.', bn: 'হ্যাকিং, কুম্ভীলকবৃত্তি এবং অনলাইন প্রতারণা।' } }
        ] 
      },
      { 
        id: 'i4', 
        title: { en: 'Chapter 4: Use of Spreadsheet', bn: 'অধ্যায় ৪: স্প্রেডশিটের ব্যবহার' }, 
        desc: { en: 'Data analysis and calculations using spreadsheets.', bn: 'স্প্রেডশিট ব্যবহার করে ডেটা বিশ্লেষণ এবং হিসাব-নিকাশ।' }, 
        topics: [
          { title: { en: 'Formulas', bn: 'সূত্র' }, desc: { en: 'Using formulas for addition, subtraction, etc.', bn: 'যোগ, বিয়োগ ইত্যাদির জন্য সূত্রের ব্যবহার।' } },
          { title: { en: 'Charts', bn: 'চার্ট' }, desc: { en: 'Creating bar charts and pie charts.', bn: 'বার চার্ট এবং পাই চার্ট তৈরি।' } }
        ] 
      },
      { 
        id: 'i5', 
        title: { en: 'Chapter 5: Use of the Internet in Education and Daily Life', bn: 'অধ্যায় ৫: শিক্ষা ও দৈনন্দিন জীবনে ইন্টারনেটের ব্যবহার' }, 
        desc: { en: 'Online learning, email, and solving everyday problems.', bn: 'অনলাইন শিক্ষা, ইমেইল এবং দৈনন্দিন সমস্যা সমাধানে ইন্টারনেট।' }, 
        topics: [
          { title: { en: 'E-Learning', bn: 'ই-লার্নিং' }, desc: { en: 'Learning through the internet.', bn: 'ইন্টারনেটের মাধ্যমে শিক্ষা গ্রহণ।' } },
          { title: { en: 'Email', bn: 'ইমেইল' }, desc: { en: 'Sending and receiving electronic mail.', bn: 'ইলেকট্রনিক মেইল পাঠানো এবং গ্রহণ করা।' } }
        ] 
      },
    ]
  },
  {
    id: 'agriculture',
    name: { en: 'Agricultural Studies', bn: 'কৃষি শিক্ষা' },
    icon: Leaf,
    color: 'text-emerald-400', bg: 'bg-emerald-400/10',
    desc: { en: 'Agricultural Studies.', bn: 'কৃষি শিক্ষা।' },
    chapters: [
      { 
        id: 'a1', 
        title: { en: 'Chapter 1: Agriculture in Bangladesh and International Context', bn: 'অধ্যায় ১: বাংলাদেশের কৃষি ও আন্তর্জাতিক প্রেক্ষাপট' }, 
        desc: { en: 'Global and local agriculture.', bn: 'বৈশ্বিক এবং স্থানীয় কৃষি।' }, 
        topics: [
          { title: { en: 'BD Agriculture', bn: 'বাংলাদেশের কৃষি' }, desc: { en: 'Overview of agriculture in Bangladesh.', bn: 'বাংলাদেশের কৃষির সার্বিক চিত্র।' } },
          { title: { en: 'Global Context', bn: 'আন্তর্জাতিক প্রেক্ষাপট' }, desc: { en: 'Agriculture in other countries.', bn: 'অন্যান্য দেশের কৃষি।' } }
        ] 
      },
      { 
        id: 'a2', 
        title: { en: 'Chapter 2: Agricultural Technology', bn: 'অধ্যায় ২: কৃষি প্রযুক্তি' }, 
        desc: { en: 'Modern farming methods.', bn: 'আধুনিক কৃষি পদ্ধতি।' }, 
        topics: [
          { title: { en: 'Modern Tools', bn: 'আধুনিক যন্ত্রপাতি' }, desc: { en: 'Use of tractors and harvesters.', bn: 'ট্রাক্টর এবং হারভেস্টারের ব্যবহার।' } },
          { title: { en: 'Irrigation', bn: 'সেচ' }, desc: { en: 'Methods of watering crops.', bn: 'ফসলে পানি দেওয়ার পদ্ধতি।' } }
        ] 
      },
      { 
        id: 'a3', 
        title: { en: 'Chapter 3: Agricultural Inputs', bn: 'অধ্যায় ৩: কৃষি উপকরণ' }, 
        desc: { en: 'Seeds, fertilizers, and tools.', bn: 'বীজ, সার এবং যন্ত্রপাতি।' }, 
        topics: [
          { title: { en: 'Seeds', bn: 'বীজ' }, desc: { en: 'Selection and preservation of seeds.', bn: 'বীজ নির্বাচন ও সংরক্ষণ।' } },
          { title: { en: 'Fertilizers', bn: 'সার' }, desc: { en: 'Organic and chemical fertilizers.', bn: 'জৈব ও রাসায়নিক সার।' } }
        ] 
      },
      { 
        id: 'a4', 
        title: { en: 'Chapter 4: Agricultural Production', bn: 'অধ্যায় ৪: কৃষিজ উৎপাদন' }, 
        desc: { en: 'Crop cultivation processes.', bn: 'ফসল চাষের প্রক্রিয়া।' }, 
        topics: [
          { title: { en: 'Rice Cultivation', bn: 'ধান চাষ' }, desc: { en: 'Steps in growing rice.', bn: 'ধান চাষের ধাপসমূহ।' } },
          { title: { en: 'Fish Farming', bn: 'মৎস্য চাষ' }, desc: { en: 'Methods of aquaculture.', bn: 'মাছ চাষের পদ্ধতি।' } }
        ] 
      },
      { 
        id: 'a5', 
        title: { en: 'Chapter 5: Afforestation', bn: 'অধ্যায় ৫: বনায়ন' }, 
        desc: { en: 'Forestry and tree plantation.', bn: 'বনায়ন এবং বৃক্ষরোপণ।' }, 
        topics: [
          { title: { en: 'Social Forestry', bn: 'সামাজিক বনায়ন' }, desc: { en: 'Community-based tree planting.', bn: 'সম্প্রদায় ভিত্তিক বৃক্ষরোপণ।' } },
          { title: { en: 'Conservation', bn: 'সংরক্ষণ' }, desc: { en: 'Protecting forests and wildlife.', bn: 'বন ও বন্যপ্রাণী সংরক্ষণ।' } }
        ] 
      },
      { 
        id: 'a6', 
        title: { en: 'Chapter 6: Agricultural Cooperatives', bn: 'অধ্যায় ৬: কৃষি সমবায়' }, 
        desc: { en: 'Farming cooperatives and economics.', bn: 'কৃষি সমবায় এবং অর্থনীতি।' }, 
        topics: [
          { title: { en: 'Cooperatives', bn: 'সমবায়' }, desc: { en: 'Benefits of working together.', bn: 'একসাথে কাজ করার সুবিধা।' } },
          { title: { en: 'Microcredit', bn: 'ক্ষুদ্রঋণ' }, desc: { en: 'Loans for small farmers.', bn: 'ক্ষুদ্র কৃষকদের জন্য ঋণ।' } }
        ] 
      },
    ]
  },
  {
    id: 'religion',
    name: { en: 'Religion', bn: 'ধর্ম ও নৈতিক শিক্ষা' },
    icon: ScrollText,
    color: 'text-yellow-400', bg: 'bg-yellow-400/10',
    desc: { en: 'Moral and Religious Education.', bn: 'নৈতিক ও ধর্মীয় শিক্ষা।' },
    chapters: [
      { 
        id: 'r1', 
        title: { en: 'Islamic Studies - Chapter 1: Aqaid', bn: 'ইসলাম শিক্ষা - অধ্যায় ১: আকাইদ' }, 
        desc: { en: 'Core principles of faith.', bn: 'বিশ্বাসের মূলনীতি।' }, 
        topics: [
          { title: { en: 'Iman', bn: 'ঈমান' }, desc: { en: 'Faith in Allah and His messengers.', bn: 'আল্লাহ ও তাঁর রাসূলগণের প্রতি বিশ্বাস।' } },
          { title: { en: 'Tawhid', bn: 'তাওহীদ' }, desc: { en: 'Oneness of Allah.', bn: 'আল্লাহর একত্ববাদ।' } }
        ] 
      },
      { 
        id: 'r2', 
        title: { en: 'Islamic Studies - Chapter 2: Ibadat', bn: 'ইসলাম শিক্ষা - অধ্যায় ২: ইবাদত' }, 
        desc: { en: 'Worship and rituals.', bn: 'উপাসনা ও রীতিনীতি।' }, 
        topics: [
          { title: { en: 'Salat', bn: 'সালাত' }, desc: { en: 'The five daily prayers.', bn: 'দৈনিক পাঁচ ওয়াক্ত নামাজ।' } },
          { title: { en: 'Zakat', bn: 'যাকাত' }, desc: { en: 'Charity and almsgiving.', bn: 'দান ও যাকাত প্রদান।' } }
        ] 
      },
      { 
        id: 'r3', 
        title: { en: 'Islamic Studies - Chapter 3: Quran and Hadith Education', bn: 'ইসলাম শিক্ষা - অধ্যায় ৩: কুরআন ও হাদিস শিক্ষা' }, 
        desc: { en: 'Teachings of Quran and Hadith.', bn: 'কুরআন ও হাদিসের শিক্ষা।' }, 
        topics: [
          { title: { en: 'Tajweed', bn: 'তাজবীদ' }, desc: { en: 'Rules of Quran recitation.', bn: 'কুরআন তিলাওয়াতের নিয়ম।' } },
          { title: { en: 'Hadith', bn: 'হাদিস' }, desc: { en: 'Sayings of Prophet Muhammad (PBUH).', bn: 'মহানবী (সা.)-এর বাণী।' } }
        ] 
      },
      { 
        id: 'r4', 
        title: { en: 'Islamic Studies - Chapter 4: Akhlaq', bn: 'ইসলাম শিক্ষা - অধ্যায় ৪: আখলাক' }, 
        desc: { en: 'Moral character and conduct.', bn: 'নৈতিক চরিত্র এবং আচরণ।' }, 
        topics: [
          { title: { en: 'Good Character', bn: 'সচ্চরিত্র' }, desc: { en: 'Virtues like honesty and patience.', bn: 'সততা ও ধৈর্যের মতো গুণাবলী।' } },
          { title: { en: 'Social Etiquette', bn: 'সামাজিক শিষ্টাচার' }, desc: { en: 'Behavior towards others.', bn: 'অন্যদের প্রতি আচরণ।' } }
        ] 
      },
      { 
        id: 'r5', 
        title: { en: 'Islamic Studies - Chapter 5: Ideal Biographies', bn: 'ইসলাম শিক্ষা - অধ্যায় ৫: আদর্শ জীবনচরিত' }, 
        desc: { en: 'Lives of prophets and noble figures.', bn: 'নবী ও মহৎ ব্যক্তিদের জীবন।' }, 
        topics: [
          { title: { en: 'Prophet Muhammad (PBUH)', bn: 'মহানবী (সা.)' }, desc: { en: 'Life and teachings of the final prophet.', bn: 'শেষ নবীর জীবন ও শিক্ষা।' } },
          { title: { en: 'Caliphs', bn: 'খলিফাগণ' }, desc: { en: 'Lives of the four rightly guided caliphs.', bn: 'চার খলিফার জীবন।' } }
        ] 
      },
      { 
        id: 'r6', 
        title: { en: 'Hindu Religion - Chapter 1: The Nature of God', bn: 'হিন্দু ধর্ম - অধ্যায় ১: ঈশ্বরের স্বরূপ' }, 
        desc: { en: 'Understanding the nature of God.', bn: 'ঈশ্বরের স্বরূপ বোঝা।' }, 
        topics: [
          { title: { en: 'Brahma', bn: 'ব্রহ্ম' }, desc: { en: 'The supreme reality.', bn: 'পরম সত্তা।' } },
          { title: { en: 'Ishvara', bn: 'ঈশ্বর' }, desc: { en: 'God as the ruler of the universe.', bn: 'মহাবিশ্বের শাসক হিসেবে ঈশ্বর।' } }
        ] 
      },
      { 
        id: 'r7', 
        title: { en: 'Hindu Religion - Chapter 2: The Scripture', bn: 'হিন্দু ধর্ম - অধ্যায় ২: ধর্মগ্রন্থ' }, 
        desc: { en: 'Vedic literature and Srimadbhagavadgita.', bn: 'বৈদিক সাহিত্য এবং শ্রীমদভগবদ্গীতা।' }, 
        topics: [
          { title: { en: 'Vedas', bn: 'বেদ' }, desc: { en: 'The oldest scriptures.', bn: 'প্রাচীনতম ধর্মগ্রন্থ।' } },
          { title: { en: 'Gita', bn: 'গীতা' }, desc: { en: 'Teachings of Lord Krishna.', bn: 'ভগবান শ্রীকৃষ্ণের শিক্ষা।' } }
        ] 
      },
      { 
        id: 'r8', 
        title: { en: 'Hindu Religion - Chapter 3: The Nature and Belief of Hinduism', bn: 'হিন্দু ধর্ম - অধ্যায় ৩: হিন্দুধর্মের স্বরূপ ও বিশ্বাস' }, 
        desc: { en: 'Characteristics, evolution, and beliefs.', bn: 'বৈশিষ্ট্য, বিবর্তন এবং বিশ্বাস।' }, 
        topics: [
          { title: { en: 'Karma', bn: 'কর্মফল' }, desc: { en: 'The law of cause and effect.', bn: 'কর্ম ও ফলের নীতি।' } },
          { title: { en: 'Rebirth', bn: 'পুনর্জন্ম' }, desc: { en: 'The cycle of birth and death.', bn: 'জন্ম ও মৃত্যুর চক্র।' } }
        ] 
      },
      { 
        id: 'r9', 
        title: { en: 'Hindu Religion - Chapter 4: Daily Practice (Nitya Karma) and Positions of Meditation (Yogasana)', bn: 'হিন্দু ধর্ম - অধ্যায় ৪: নিত্যকর্ম ও যোগাসন' }, 
        desc: { en: 'Daily rituals and yoga postures.', bn: 'নিত্যকর্ম এবং যোগাসন।' }, 
        topics: [
          { title: { en: 'Nitya Karma', bn: 'নিত্যকর্ম' }, desc: { en: 'Daily religious duties.', bn: 'দৈনন্দিন ধর্মীয় কর্তব্য।' } },
          { title: { en: 'Yogasana', bn: 'যোগাসন' }, desc: { en: 'Postures for physical and mental health.', bn: 'শারীরিক ও মানসিক স্বাস্থ্যের জন্য আসন।' } }
        ] 
      },
      { 
        id: 'r10', 
        title: { en: 'Hindu Religion - Chapter 5: Gods and Goddesses and their worships', bn: 'হিন্দু ধর্ম - অধ্যায় ৫: দেব-দেবী ও পূজা-পার্বণ' }, 
        desc: { en: 'Worship of various deities.', bn: 'বিভিন্ন দেব-দেবীর পূজা।' }, 
        topics: [
          { title: { en: 'Puja', bn: 'পূজা' }, desc: { en: 'Rituals of worship.', bn: 'পূজার রীতিনীতি।' } },
          { title: { en: 'Festivals', bn: 'পার্বণ' }, desc: { en: 'Religious festivals like Durga Puja.', bn: 'দুর্গাপূজার মতো ধর্মীয় উৎসব।' } }
        ] 
      },
      { 
        id: 'r11', 
        title: { en: 'Hindu Religion - Chapter 6: Moral Lessons in Religious Stories', bn: 'হিন্দু ধর্ম - অধ্যায় ৬: ধর্মীয় উপাখ্যানে নৈতিক শিক্ষা' }, 
        desc: { en: 'Patriotism and perseverance.', bn: 'দেশপ্রেম এবং অধ্যবসায়।' }, 
        topics: [
          { title: { en: 'Ramayana', bn: 'রামায়ণ' }, desc: { en: 'Lessons from the epic Ramayana.', bn: 'রামায়ণ মহাকাব্যের শিক্ষা।' } },
          { title: { en: 'Mahabharata', bn: 'মহাভারত' }, desc: { en: 'Lessons from the epic Mahabharata.', bn: 'মহাভারত মহাকাব্যের শিক্ষা।' } }
        ] 
      },
      { 
        id: 'r12', 
        title: { en: 'Hindu Religion - Chapter 7: Ideal Biographies', bn: 'হিন্দু ধর্ম - অধ্যায় ৭: আদর্শ জীবনচরিত' }, 
        desc: { en: 'Lives of great religious figures.', bn: 'মহান ধর্মীয় ব্যক্তিত্বদের জীবন।' }, 
        topics: [
          { title: { en: 'Sri Chaitanya', bn: 'শ্রীচৈতন্য' }, desc: { en: 'Life of the saint Sri Chaitanya.', bn: 'সাধক শ্রীচৈতন্যের জীবন।' } },
          { title: { en: 'Swami Vivekananda', bn: 'স্বামী বিবেকানন্দ' }, desc: { en: 'Life and teachings of Vivekananda.', bn: 'বিবেকানন্দের জীবন ও শিক্ষা।' } }
        ] 
      },
      { 
        id: 'r13', 
        title: { en: 'Hindu Religion - Chapter 8: Hindu Religion and Moral Values', bn: 'হিন্দু ধর্ম - অধ্যায় ৮: হিন্দুধর্ম ও নৈতিক মূল্যবোধ' }, 
        desc: { en: 'Morality, justice, and non-violence.', bn: 'নৈতিকতা, ন্যায়বিচার এবং অহিংসা।' }, 
        topics: [
          { title: { en: 'Ahimsa', bn: 'অহিংসা' }, desc: { en: 'Non-violence towards all beings.', bn: 'সকল জীবের প্রতি অহিংসা।' } },
          { title: { en: 'Truthfulness', bn: 'সত্যবাদিতা' }, desc: { en: 'Importance of speaking the truth.', bn: 'সত্য বলার গুরুত্ব।' } }
        ] 
      },
    ]
  }
];
