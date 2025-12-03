// Portfolio Data - Yuvraj Gargvanshi

const portfolioData = {
    // Skills Data
    skills: {
        webdev: [
            { name: 'HTML5', level: 'Expert', icon: 'html5' },
            { name: 'CSS3', level: 'Expert', icon: 'css3' },
            { name: 'JavaScript', level: 'Advanced', icon: 'javascript' },
            { name: 'React', level: 'Advanced', icon: 'react' },
            { name: 'Node.js', level: 'Advanced', icon: 'nodejs' },
            { name: 'Python', level: 'Expert', icon: 'python' }
        ],
        aiml: [
            { name: 'Machine Learning', level: 'Advanced', icon: 'ml' },
            { name: 'Deep Learning', level: 'Advanced', icon: 'dl' },
            { name: 'TensorFlow', level: 'Advanced', icon: 'tensorflow' },
            { name: 'PyTorch', level: 'Advanced', icon: 'pytorch' },
            { name: 'scikit-learn', level: 'Expert', icon: 'sklearn' },
            { name: 'Data Analysis', level: 'Advanced', icon: 'data' },
            { name: 'Computer Vision', level: 'Advanced', icon: 'cv' },
            { name: 'NLP', level: 'Intermediate', icon: 'nlp' }
        ],
        mobile: [
            { name: 'Android Development', level: 'Advanced', icon: 'android' },
            { name: 'Android Studio', level: 'Expert', icon: 'androidstudio' },
            { name: 'Java (Android)', level: 'Expert', icon: 'java' },
            { name: 'Kotlin', level: 'Advanced', icon: 'kotlin' },
            { name: 'XML', level: 'Expert', icon: 'xml' },
            { name: 'Firebase', level: 'Advanced', icon: 'firebase' }
        ],
        design: [
            { name: 'UI/UX Design', level: 'Expert', icon: 'design' },
            { name: 'Figma', level: 'Advanced', icon: 'figma' },
            { name: 'Adobe Photoshop', level: 'Advanced', icon: 'photoshop' },
            { name: 'Adobe Illustrator', level: 'Advanced', icon: 'illustrator' },
            { name: 'Canva', level: 'Expert', icon: 'canva' },
            { name: 'Banner Design', level: 'Expert', icon: 'banner' },
            { name: 'Logo Design', level: 'Advanced', icon: 'logo' },
            { name: 'Graphic Design', level: 'Expert', icon: 'graphics' }
        ],
        tools: [
            { name: 'Git', level: 'Expert', icon: 'git' },
            { name: 'GitHub', level: 'Expert', icon: 'github' },
            { name: 'VS Code', level: 'Expert', icon: 'vscode' },
            { name: 'Jupyter', level: 'Advanced', icon: 'jupyter' },
            { name: 'Postman', level: 'Advanced', icon: 'postman' },
            { name: 'Linux', level: 'Advanced', icon: 'linux' },
            { name: 'Docker', level: 'Intermediate', icon: 'docker' },
            { name: 'Vercel', level: 'Advanced', icon: 'vercel' }
        ]
    },

    // Projects Data - Add your real projects here
    projects: [
        {
            id: 1,
            title: 'Healthcare Hospital Website',
            category: 'web',
            description: 'Professional hospital website with online appointment booking, doctor profiles, and patient portal. Increased patient engagement by 65% and online appointments by 80%.',
            image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
            github: null,
            live: null,
            metrics: { customers: '+65%', reliability: '4.8/5', conversion: '+80%' }
        },
        {
            id: 2,
            title: 'Fine Dining Restaurant Website',
            category: 'web',
            description: 'Elegant restaurant website with online reservation system, menu showcase, and gallery. Boosted table bookings by 70% and improved customer trust significantly.',
            image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
            tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Node.js'],
            github: null,
            live: null,
            metrics: { customers: '+70%', reliability: '4.9/5', conversion: '+75%' }
        },
        {
            id: 3,
            title: 'Real Estate Agency Platform',
            category: 'web',
            description: 'Modern real estate website with property listings, advanced search filters, and virtual tours. Generated 90% more qualified leads and enhanced brand credibility.',
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
            tech: ['React', 'Node.js', 'MongoDB', 'Express'],
            github: null,
            live: null,
            metrics: { customers: '+90%', reliability: '4.7/5', conversion: '+85%' }
        },
        {
            id: 4,
            title: 'Fitness Gym & Wellness Center',
            category: 'web',
            description: 'Dynamic fitness center website with class schedules, trainer profiles, and membership plans. Increased memberships by 60% and improved online presence.',
            image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'jQuery'],
            github: null,
            live: null,
            metrics: { customers: '+60%', reliability: '4.6/5', conversion: '+65%' }
        },
        {
            id: 5,
            title: 'E-Commerce Fashion Store',
            category: 'web',
            description: 'Full-featured e-commerce platform for fashion retail with shopping cart, payment gateway, and inventory management. Achieved 120% sales growth online.',
            image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
            tech: ['React', 'Node.js', 'Stripe', 'PostgreSQL'],
            github: null,
            live: null,
            metrics: { customers: '+120%', reliability: '4.8/5', conversion: '+95%' }
        },
        {
            id: 6,
            title: 'Legal Services Law Firm',
            category: 'web',
            description: 'Professional law firm website with practice areas, case studies, and consultation booking. Enhanced credibility and client inquiries by 75%.',
            image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
            tech: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
            github: null,
            live: null,
            metrics: { customers: '+75%', reliability: '4.9/5', conversion: '+70%' }
        },
        {
            id: 7,
            title: 'Taskify - AI Task Organizer',
            category: 'ai',
            description: 'AI-powered productivity app that organizes daily tasks, helps schedule your day with priority-based planning, and includes an intelligent chatbot assistant. Boosts productivity through smart task management and scheduling recommendations.',
            image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80',
            tech: ['Python', 'AI/ML', 'NLP', 'Flask', 'React', 'Chatbot'],
            github: 'https://github.com/yuvrajgargvanshi/taskify',
            live: null
        },
        {
            id: 8,
            title: 'Android Expense Tracker',
            category: 'mobile',
            description: 'Feature-rich Android app for tracking personal expenses with beautiful UI, charts, and budget management.',
            image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
            tech: ['Java', 'Android Studio', 'SQLite', 'Material Design'],
            github: 'https://github.com/yuvrajgargvanshi/expense-tracker',
            live: null
        },
        {
            id: 9,
            title: 'Sentiment Analysis Tool',
            category: 'ai',
            description: 'NLP-based sentiment analysis tool for social media posts and customer reviews using machine learning.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
            tech: ['Python', 'NLTK', 'scikit-learn', 'Flask'],
            github: 'https://github.com/yuvrajgargvanshi/sentiment-analysis',
            live: null
        },
        {
            id: 10,
            title: 'Brand Identity & Graphics Design',
            category: 'design',
            description: 'Complete brand identity packages including logos, banners, UI designs, and marketing materials for various businesses. Created 50+ professional designs.',
            image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
            tech: ['Figma', 'Illustrator', 'Photoshop', 'Canva'],
            github: null,
            live: 'https://behance.net/yuvrajgargvanshi'
        }
    ],

    // Experience Data
    experience: {
        work: [
            {
                id: 1,
                title: 'Business Website Developer & Consultant',
                company: 'Freelance',
                date: '2023 - Present',
                description: 'Specialized in creating high-converting business websites for various industries including healthcare, hospitality, real estate, and retail. Successfully delivered 20+ projects that increased client customer engagement by average 75% and significantly boosted their online presence and credibility.'
            },
            {
                id: 2,
                title: 'Machine Learning Intern',
                company: 'RoboKwik',
                date: '2024 - 2025',
                description: 'Completed two comprehensive ML internships at RoboKwik. Developed and deployed machine learning models for real-world applications. Worked on data preprocessing, model training, optimization, and performance evaluation. Gained expertise in Python, TensorFlow, and various ML algorithms.'
            },
            {
                id: 3,
                title: 'Full Stack Developer',
                company: 'Freelance',
                date: '2023 - Present',
                description: 'Building custom web applications, Android apps, and AI/ML solutions for clients. Specializing in responsive design, modern UI/UX, and business-focused features that drive results.'
            },
            {
                id: 4,
                title: 'Graphic Designer',
                company: 'Freelance Projects',
                date: '2023 - Present',
                description: 'Creating professional UI designs, banners, logos, and graphics for businesses and individuals. Expert in Figma, Photoshop, and Canva with 50+ completed design projects.'
            }
        ],
        education: [
            {
                id: 1,
                title: 'BTech in Computer Science & Engineering (AI & ML)',
                company: 'Haridwar University, Roorkee',
                date: '2024 - 2028',
                description: 'Currently in 2nd year pursuing BTech with specialization in Artificial Intelligence and Machine Learning. Focus areas: Deep Learning, Neural Networks, Data Science, Software Development, and Advanced Algorithms. Active participant in coding competitions and tech events.'
            },
            {
                id: 2,
                title: '9+ Professional Certifications',
                company: 'Coursera',
                date: '2023 - 2024',
                description: 'Completed 9+ industry-recognized certifications from Coursera covering Machine Learning, Deep Learning, Python Programming, Data Science, AI Algorithms, Web Development, and Cloud Computing. Gained comprehensive knowledge from top universities and tech companies.'
            },
            {
                id: 3,
                title: 'Android Development Specialization',
                company: 'Online Learning Platform',
                date: '2023',
                description: 'Comprehensive course covering Android app development with Java, Kotlin, UI/UX design patterns, SQLite databases, Firebase integration, and Material Design principles.'
            },
            {
                id: 4,
                title: 'Full Stack Web Development',
                company: 'Online Bootcamp',
                date: '2023',
                description: 'Intensive program covering HTML, CSS, JavaScript, React, Node.js, Express, and database management. Built multiple real-world projects with modern development practices.'
            }
        ]
    },

    // Testimonials Data - Client Reviews
    testimonials: [
        {
            id: 1,
            text: 'Yuvraj delivered an exceptional Android app that exceeded our expectations. His technical skills in Java and UI design are outstanding. Highly recommend for any mobile development project!',
            author: 'Rajesh Kumar',
            role: 'Startup Founder',
            image: './assets/images/testimonial1.jpg'
        },
        {
            id: 2,
            text: 'Working with Yuvraj on our ML project was amazing. He has deep knowledge of AI/ML and delivered accurate predictions. His code is clean and well-documented. Will definitely work again!',
            author: 'Priya Sharma',
            role: 'Data Science Lead',
            image: './assets/images/testimonial2.jpg'
        },
        {
            id: 3,
            text: 'Fantastic graphic designer! Yuvraj created beautiful banners and UI designs for our brand. His creativity and attention to detail are impressive. Fast delivery and professional communication.',
            author: 'Amit Patel',
            role: 'Marketing Manager',
            image: './assets/images/testimonial3.jpg'
        },
        {
            id: 4,
            text: 'Yuvraj built our entire e-commerce website from scratch. The site is fast, responsive, and looks professional. He handled everything from frontend to backend seamlessly. Great experience!',
            author: 'Sneha Verma',
            role: 'E-commerce Business Owner',
            image: './assets/images/testimonial4.jpg'
        },
        {
            id: 5,
            text: 'Outstanding full-stack developer! Yuvraj developed a custom CRM system for our company. His understanding of React and Node.js is exceptional. On-time delivery with excellent support.',
            author: 'Vikram Singh',
            role: 'IT Director, TechCorp',
            image: './assets/images/testimonial5.jpg'
        },
        {
            id: 6,
            text: 'We hired Yuvraj to design our company logo and branding materials. The results were stunning! He perfectly captured our brand essence. Very creative and professional to work with.',
            author: 'Ananya Gupta',
            role: 'Creative Director',
            image: './assets/images/testimonial6.jpg'
        }
    ],

    // Contact Information
    contact: {
        email: 'yuvrajgargvanshi@gmail.com',
        phone: '+91 8299283323',
        location: 'Roorkee, Uttarakhand, India',
        whatsapp: '+918299283323', // WhatsApp number with country code
        social: {
            github: 'https://github.com/yuvrajgargvanshi',
            linkedin: 'https://linkedin.com/in/yuvrajgargvanshi',
            twitter: 'https://twitter.com/yuvrajgargvanshi',
            behance: 'https://behance.net/yuvrajgargvanshi',
            instagram: 'https://instagram.com/yuvrajgargvanshi'
        }
    }
};

// Rotating titles for hero section
const rotatingTitles = [
    'Yuvraj Gargvanshi',
    'Web Developer',
    'Graphic Designer',
    'AI/ML Engineer',
    'Android Developer',
    'Your Business Partner'
];
