// Content of the website "Services" and "Services Details" pages (UserFront/src/pages/Services.js,
// ServicesDetails.js). On the website these two pages are English only; the French and Arabic
// versions below were written for the app.

export const SERVICE_IMAGES = {
  motivation: { large: require('../../assets/images/services/mental-large.jpg'), small: require('../../assets/images/services/mental-small.jpg') },
  workout: { large: require('../../assets/images/services/workout-large.webp'), small: require('../../assets/images/services/workout-small.jpg') },
  courses: { large: require('../../assets/images/services/courses-large.jpg'), small: require('../../assets/images/services/courses-small.jpg') },
  fatloss: { large: require('../../assets/images/services/fatloss-large.jpg'), small: require('../../assets/images/services/fatloss-small.jpg') },
  diet: { large: require('../../assets/images/services/diet-large.jpg'), small: require('../../assets/images/services/diet-small.jpg') },
  coach: { large: require('../../assets/images/services/health-large.jpg'), small: require('../../assets/images/services/health-small.jpg') },
  gain: { large: require('../../assets/images/services/gain-large.jpg'), small: require('../../assets/images/services/gain-small.jpg') },
};

export const SERVICE_ICONS = [
  require('../../assets/images/services/icon-1.png'),
  require('../../assets/images/services/icon-2.png'),
  require('../../assets/images/services/icon-3.png'),
  require('../../assets/images/services/icon-4.png'),
  require('../../assets/images/services/icon-5.png'),
  require('../../assets/images/services/icon-6.png'),
];

/** Services page cards. `detail` = which Service Details entry "Read More" opens. */
export const SERVICES = {
  en: [
    { title: 'Right Nutrition', detail: 'diet', description: 'Discover personalized nutrition plans tailored to your health goals and lifestyle needs.' },
    { title: 'Health & Fitness', detail: 'coach', description: 'Comprehensive wellness programs combining exercise, nutrition, and healthy living strategies.' },
    { title: 'Gym & Exercise', detail: 'workout', description: 'Expert-guided workout routines and training programs to help you achieve your fitness goals.' },
    { title: 'Health Motivation', detail: 'motivation', description: 'Inspirational coaching and support to keep you motivated on your health journey.' },
    { title: 'Healthy Heart', detail: 'fatloss', description: 'Specialized cardiovascular health programs designed to strengthen your heart and improve circulation.' },
    { title: 'Smoothie & Juice', detail: 'diet', description: 'Nutritious recipes and meal plans featuring fresh smoothies and juices for optimal health.' },
  ],
  fr: [
    { title: 'Bonne nutrition', detail: 'diet', description: 'Découvrez des plans nutritionnels personnalisés, adaptés à vos objectifs de santé et à votre mode de vie.' },
    { title: 'Santé & Forme', detail: 'coach', description: "Des programmes bien-être complets qui associent l'exercice, la nutrition et des habitudes de vie saines." },
    { title: 'Salle & Exercice', detail: 'workout', description: "Des routines et des programmes d'entraînement guidés par des experts pour atteindre vos objectifs." },
    { title: 'Motivation santé', detail: 'motivation', description: 'Un coaching inspirant et un accompagnement pour rester motivé(e) tout au long de votre parcours santé.' },
    { title: 'Cœur en bonne santé', detail: 'fatloss', description: 'Des programmes cardiovasculaires spécialisés pour renforcer votre cœur et améliorer votre circulation.' },
    { title: 'Smoothies & Jus', detail: 'diet', description: 'Des recettes et des plans de repas nutritifs à base de smoothies et de jus frais pour une santé optimale.' },
  ],
  ar: [
    { title: 'التغذية السليمة', detail: 'diet', description: 'اكتشف خططاً غذائية مخصصة تناسب أهدافك الصحية ونمط حياتك.' },
    { title: 'الصحة واللياقة', detail: 'coach', description: 'برامج صحية متكاملة تجمع بين التمارين والتغذية وأسلوب الحياة الصحي.' },
    { title: 'النادي والتمارين', detail: 'workout', description: 'روتينات وبرامج تدريبية بإشراف خبراء لمساعدتك على تحقيق أهداف لياقتك.' },
    { title: 'التحفيز الصحي', detail: 'motivation', description: 'تدريب ملهم ودعم مستمر ليبقى حماسك عالياً طوال رحلتك الصحية.' },
    { title: 'قلب سليم', detail: 'fatloss', description: 'برامج متخصصة لصحة القلب والأوعية الدموية تقوّي قلبك وتحسّن الدورة الدموية.' },
    { title: 'سموذي وعصائر', detail: 'diet', description: 'وصفات وخطط وجبات مغذية تعتمد على السموذي والعصائر الطازجة لصحة أفضل.' },
  ],
};

export const DETAIL_ORDER = ['motivation', 'workout', 'courses', 'fatloss', 'diet', 'coach', 'gain'];

/** Services Details content, per language. */
export const DETAILS = {
  en: {
    motivation: {
      menu: 'Motivation',
      title: 'Motivation & Mental Strength',
      description:
        'We believe that mental strength is just as important as physical strength. Our motivation programs are designed to help you overcome mental barriers and achieve your fitness goals with the right mindset.',
      detailText:
        'Our expert coaches will work with you to develop a positive mindset, set achievable goals, and maintain consistency. We provide personalized motivation strategies, goal-setting workshops, and mental coaching sessions to keep you inspired throughout your fitness journey.',
      sectionTitle: 'Benefits of Our Motivation Program',
      benefits: [
        'Personalized goal-setting sessions with expert coaches',
        'Weekly motivation workshops and group support',
        'Mental strength training and mindfulness techniques',
      ],
      additionalInfo:
        'Join our community of motivated individuals who support each other in achieving their fitness dreams. Our motivation program has helped thousands of members stay committed and reach their goals.',
      ctaTitle: 'Ready to Transform Your Mindset?',
      ctaText:
        'Start your journey with our motivation program and discover the mental strength you need to succeed in your fitness goals.',
    },
    workout: {
      menu: 'Workout',
      title: 'Professional Workout Programs',
      description:
        "Our workout programs are designed by certified trainers to help you achieve maximum results. Whether you're a beginner or advanced athlete, we have the perfect program for you.",
      detailText:
        'We offer a variety of workout styles including strength training, cardio, HIIT, functional fitness, and more. Each program is tailored to your fitness level and goals, ensuring safe and effective progress.',
      sectionTitle: 'What Makes Our Workouts Special',
      benefits: [
        'Customized workout plans based on your fitness level',
        'Access to state-of-the-art equipment and facilities',
        'Expert guidance from certified personal trainers',
      ],
      additionalInfo:
        'Our workout programs are constantly updated with the latest fitness science and techniques. We track your progress and adjust your program to ensure continuous improvement and prevent plateaus.',
      ctaTitle: 'Start Your Workout Journey',
      ctaText:
        'Join our workout programs and experience the difference that professional training can make in your fitness journey.',
    },
    courses: {
      menu: 'Online Courses',
      title: 'Comprehensive Online Fitness Courses',
      description:
        'Access world-class fitness education from anywhere. Our online courses cover everything from basic fitness principles to advanced training techniques, nutrition, and wellness.',
      detailText:
        'Learn at your own pace with our extensive library of video courses, downloadable resources, and interactive content. Each course is taught by industry experts with years of experience in fitness and wellness.',
      sectionTitle: 'Course Features',
      benefits: [
        '24/7 access to comprehensive video lessons and materials',
        'Certification programs recognized by fitness industry',
        'Interactive quizzes and practical assignments',
      ],
      additionalInfo:
        'Our online courses are perfect for fitness enthusiasts, aspiring trainers, or anyone looking to deepen their knowledge. Get lifetime access to course materials and updates.',
      ctaTitle: 'Enroll in Online Courses',
      ctaText:
        'Expand your fitness knowledge with our expert-led online courses. Start learning today and take your fitness expertise to the next level.',
    },
    fatloss: {
      menu: 'Fat Loss',
      title: 'Effective Fat Loss Programs',
      description:
        'Achieve sustainable fat loss with our scientifically-backed programs. We focus on healthy, long-term results through proper nutrition, exercise, and lifestyle changes.',
      detailText:
        'Our fat loss programs combine cardio training, strength building, and nutritional guidance to help you burn fat while preserving muscle mass. We teach you sustainable habits that last a lifetime.',
      sectionTitle: 'Fat Loss Program Benefits',
      benefits: [
        'Personalized meal plans and nutrition coaching',
        'Metabolic testing and body composition analysis',
        'Proven workout routines designed for fat burning',
      ],
      additionalInfo:
        "We don't believe in quick fixes or fad diets. Our approach focuses on creating a caloric deficit through smart nutrition and effective exercise while maintaining your energy and health.",
      ctaTitle: 'Begin Your Fat Loss Journey',
      ctaText:
        'Transform your body with our proven fat loss programs. Get the support and guidance you need to achieve lasting results.',
    },
    diet: {
      menu: 'Perfect Diet',
      title: 'Customized Nutrition & Diet Plans',
      description:
        'Nutrition is the foundation of fitness success. Our registered dietitians create personalized meal plans that align with your goals, preferences, and lifestyle.',
      detailText:
        "We believe there's no one-size-fits-all diet. Our nutrition experts work with you to develop a sustainable eating plan that you can maintain long-term while achieving your fitness goals.",
      sectionTitle: 'Nutrition Services',
      benefits: [
        'One-on-one consultations with registered dietitians',
        'Customized meal plans with recipes and shopping lists',
        'Ongoing support and plan adjustments as needed',
      ],
      additionalInfo:
        'Our diet plans consider your food preferences, allergies, budget, and schedule. We teach you how to make healthy choices and develop a positive relationship with food.',
      ctaTitle: 'Get Your Perfect Diet Plan',
      ctaText: 'Fuel your body right with a personalized nutrition plan. Start eating better and feeling better today.',
    },
    coach: {
      menu: 'Health Coach',
      title: 'Personal Health Coaching',
      description:
        'Work one-on-one with a dedicated health coach who will guide you through every aspect of your wellness journey. Get personalized support, accountability, and expert advice.',
      detailText:
        "Our certified health coaches provide comprehensive support covering fitness, nutrition, stress management, sleep optimization, and lifestyle habits. They're your partner in achieving total wellness.",
      sectionTitle: 'Health Coaching Benefits',
      benefits: [
        'Weekly one-on-one coaching sessions and check-ins',
        'Holistic approach covering all aspects of wellness',
        'Accountability and motivation to keep you on track',
      ],
      additionalInfo:
        'Health coaching goes beyond just exercise and diet. We help you develop sustainable habits, overcome obstacles, and create a balanced lifestyle that supports your long-term health and happiness.',
      ctaTitle: 'Work With a Health Coach',
      ctaText: 'Get the personalized guidance and support you need to transform your health. Connect with a coach today.',
    },
    gain: {
      menu: 'Weight Gain',
      title: 'Healthy Weight Gain Programs',
      description:
        'Build muscle and gain weight the healthy way. Our weight gain programs focus on proper nutrition and strength training to help you add quality mass and build a stronger physique.',
      detailText:
        "Whether you're naturally thin, recovering from illness, or looking to build muscle mass, our programs provide the structure and support you need to gain weight safely and effectively.",
      sectionTitle: 'Weight Gain Program Features',
      benefits: [
        'High-calorie meal plans designed for muscle growth',
        'Strength training programs focused on mass building',
        'Supplement guidance and nutritional support',
      ],
      additionalInfo:
        'We help you create a caloric surplus through nutrient-dense foods and effective resistance training. Our approach ensures you gain quality muscle mass, not just empty calories.',
      ctaTitle: 'Start Building Mass',
      ctaText:
        'Transform your physique with our weight gain programs. Get the nutrition and training plan you need to build muscle and strength.',
    },
  },

  fr: {
    motivation: {
      menu: 'Motivation',
      title: 'Motivation & force mentale',
      description:
        "Nous pensons que la force mentale est aussi importante que la force physique. Nos programmes de motivation vous aident à dépasser vos blocages et à atteindre vos objectifs avec le bon état d'esprit.",
      detailText:
        "Nos coachs experts vous aident à développer un état d'esprit positif, à fixer des objectifs atteignables et à rester régulier(ère). Stratégies de motivation personnalisées, ateliers de définition d'objectifs et séances de coaching mental vous inspirent tout au long de votre parcours.",
      sectionTitle: 'Les avantages de notre programme de motivation',
      benefits: [
        "Séances personnalisées de définition d'objectifs avec des coachs experts",
        'Ateliers de motivation hebdomadaires et soutien de groupe',
        'Renforcement mental et techniques de pleine conscience',
      ],
      additionalInfo:
        'Rejoignez une communauté de personnes motivées qui se soutiennent pour réaliser leurs rêves de forme. Notre programme de motivation a aidé des milliers de membres à rester engagés et à atteindre leurs objectifs.',
      ctaTitle: "Prêt(e) à changer d'état d'esprit ?",
      ctaText:
        'Commencez avec notre programme de motivation et découvrez la force mentale dont vous avez besoin pour réussir vos objectifs.',
    },
    workout: {
      menu: 'Entraînement',
      title: "Programmes d'entraînement professionnels",
      description:
        'Nos programmes sont conçus par des coachs certifiés pour des résultats maximaux. Débutant(e) ou athlète confirmé(e), nous avons le programme qu’il vous faut.',
      detailText:
        "Nous proposons de nombreux styles d'entraînement : renforcement musculaire, cardio, HIIT, entraînement fonctionnel et plus encore. Chaque programme est adapté à votre niveau et à vos objectifs, pour une progression sûre et efficace.",
      sectionTitle: 'Ce qui rend nos entraînements uniques',
      benefits: [
        "Plans d'entraînement personnalisés selon votre niveau",
        'Accès à des équipements et installations modernes',
        'Accompagnement par des coachs personnels certifiés',
      ],
      additionalInfo:
        'Nos programmes sont régulièrement mis à jour avec les dernières avancées scientifiques. Nous suivons vos progrès et ajustons votre programme pour une amélioration continue, sans stagnation.',
      ctaTitle: 'Commencez votre parcours',
      ctaText:
        "Rejoignez nos programmes d'entraînement et découvrez la différence qu'un coaching professionnel peut faire.",
    },
    courses: {
      menu: 'Cours en ligne',
      title: 'Cours de fitness en ligne complets',
      description:
        "Accédez à une formation fitness de qualité où que vous soyez. Nos cours en ligne couvrent tout : des bases de la forme aux techniques d'entraînement avancées, en passant par la nutrition et le bien-être.",
      detailText:
        'Apprenez à votre rythme grâce à notre vaste bibliothèque de cours vidéo, de ressources téléchargeables et de contenus interactifs. Chaque cours est animé par des experts expérimentés en fitness et bien-être.',
      sectionTitle: 'Points forts des cours',
      benefits: [
        'Accès 24h/24 et 7j/7 aux leçons vidéo et aux supports',
        'Programmes de certification reconnus dans le secteur du fitness',
        'Quiz interactifs et exercices pratiques',
      ],
      additionalInfo:
        'Nos cours en ligne conviennent aux passionné(e)s de fitness, aux futurs coachs et à toute personne qui veut approfondir ses connaissances. Accès à vie aux contenus et à leurs mises à jour.',
      ctaTitle: "S'inscrire aux cours en ligne",
      ctaText:
        'Développez vos connaissances avec nos cours en ligne animés par des experts. Commencez dès aujourd’hui et passez au niveau supérieur.',
    },
    fatloss: {
      menu: 'Perte de graisse',
      title: 'Programmes de perte de graisse efficaces',
      description:
        'Perdez de la graisse durablement grâce à nos programmes fondés sur la science. Nous visons des résultats sains et durables grâce à une bonne nutrition, à l’exercice et à de nouvelles habitudes de vie.',
      detailText:
        'Nos programmes associent cardio, renforcement musculaire et conseils nutritionnels pour brûler la graisse tout en préservant la masse musculaire. Nous vous apprenons des habitudes durables pour toute la vie.',
      sectionTitle: 'Les avantages du programme perte de graisse',
      benefits: [
        'Plans de repas personnalisés et coaching nutritionnel',
        'Bilan métabolique et analyse de la composition corporelle',
        'Routines d’entraînement éprouvées pour brûler les graisses',
      ],
      additionalInfo:
        "Nous ne croyons pas aux solutions miracles ni aux régimes à la mode. Notre approche crée un déficit calorique grâce à une alimentation intelligente et à un exercice efficace, tout en préservant votre énergie et votre santé.",
      ctaTitle: 'Commencez votre perte de graisse',
      ctaText:
        "Transformez votre corps avec nos programmes éprouvés. Bénéficiez du soutien et de l'accompagnement nécessaires pour des résultats durables.",
    },
    diet: {
      menu: 'Régime parfait',
      title: 'Plans nutritionnels et alimentaires sur mesure',
      description:
        'La nutrition est la base de la réussite en fitness. Nos diététicien(ne)s diplômé(e)s créent des plans de repas personnalisés selon vos objectifs, vos préférences et votre mode de vie.',
      detailText:
        "Il n'existe pas de régime universel. Nos experts en nutrition construisent avec vous un plan alimentaire durable, que vous pourrez garder sur le long terme tout en atteignant vos objectifs.",
      sectionTitle: 'Services de nutrition',
      benefits: [
        'Consultations individuelles avec des diététicien(ne)s diplômé(e)s',
        'Plans de repas sur mesure avec recettes et listes de courses',
        'Suivi continu et ajustements du plan si nécessaire',
      ],
      additionalInfo:
        'Nos plans tiennent compte de vos goûts, allergies, budget et emploi du temps. Nous vous apprenons à faire des choix sains et à développer une relation positive avec la nourriture.',
      ctaTitle: 'Obtenez votre plan alimentaire idéal',
      ctaText: 'Nourrissez bien votre corps avec un plan personnalisé. Mangez mieux et sentez-vous mieux dès aujourd’hui.',
    },
    coach: {
      menu: 'Coach santé',
      title: 'Coaching santé personnalisé',
      description:
        'Travaillez en individuel avec un coach santé dédié qui vous guide dans tous les aspects de votre bien-être. Soutien personnalisé, suivi et conseils d’expert.',
      detailText:
        'Nos coachs santé certifiés vous accompagnent sur la forme, la nutrition, la gestion du stress, le sommeil et les habitudes de vie. Ils sont vos partenaires pour un bien-être complet.',
      sectionTitle: 'Les avantages du coaching santé',
      benefits: [
        'Séances de coaching individuelles et points hebdomadaires',
        'Une approche globale de tous les aspects du bien-être',
        'Suivi et motivation pour rester sur la bonne voie',
      ],
      additionalInfo:
        "Le coaching santé va au-delà du sport et de l'alimentation. Nous vous aidons à créer des habitudes durables, à surmonter les obstacles et à trouver un équilibre de vie pour votre santé et votre bonheur.",
      ctaTitle: 'Travaillez avec un coach santé',
      ctaText: "Obtenez l'accompagnement personnalisé dont vous avez besoin pour transformer votre santé. Contactez un coach dès aujourd'hui.",
    },
    gain: {
      menu: 'Prise de poids',
      title: 'Programmes de prise de poids saine',
      description:
        'Prenez du muscle et du poids sainement. Nos programmes misent sur une bonne nutrition et la musculation pour gagner une masse de qualité et un physique plus fort.',
      detailText:
        'Que vous soyez naturellement mince, en convalescence ou en quête de masse musculaire, nos programmes vous donnent la structure et le soutien pour prendre du poids en toute sécurité.',
      sectionTitle: 'Points forts du programme prise de poids',
      benefits: [
        'Plans de repas riches en calories pour la croissance musculaire',
        'Programmes de musculation axés sur la prise de masse',
        'Conseils en compléments et soutien nutritionnel',
      ],
      additionalInfo:
        'Nous vous aidons à créer un surplus calorique grâce à des aliments riches en nutriments et à une musculation efficace. Vous gagnez de la masse musculaire de qualité, pas des calories vides.',
      ctaTitle: 'Commencez la prise de masse',
      ctaText:
        'Transformez votre physique avec nos programmes de prise de poids. Obtenez le plan nutritionnel et d’entraînement pour gagner en muscle et en force.',
    },
  },

  ar: {
    motivation: {
      menu: 'التحفيز',
      title: 'التحفيز والقوة الذهنية',
      description:
        'نؤمن بأن القوة الذهنية لا تقل أهمية عن القوة البدنية. صُممت برامج التحفيز لدينا لمساعدتك على تجاوز الحواجز الذهنية وتحقيق أهداف لياقتك بالعقلية الصحيحة.',
      detailText:
        'سيعمل معك مدربونا الخبراء على بناء عقلية إيجابية ووضع أهداف قابلة للتحقيق والمحافظة على الاستمرارية. نقدم استراتيجيات تحفيز مخصصة وورش عمل لتحديد الأهداف وجلسات تدريب ذهني لتبقى ملهَماً طوال رحلتك.',
      sectionTitle: 'مزايا برنامج التحفيز',
      benefits: [
        'جلسات مخصصة لتحديد الأهداف مع مدربين خبراء',
        'ورش تحفيز أسبوعية ودعم جماعي',
        'تدريب على القوة الذهنية وتقنيات اليقظة الذهنية',
      ],
      additionalInfo:
        'انضم إلى مجتمع من الأشخاص المتحمسين الذين يدعمون بعضهم لتحقيق أحلامهم في اللياقة. ساعد برنامج التحفيز لدينا آلاف الأعضاء على الالتزام وبلوغ أهدافهم.',
      ctaTitle: 'هل أنت مستعد لتغيير طريقة تفكيرك؟',
      ctaText: 'ابدأ رحلتك مع برنامج التحفيز واكتشف القوة الذهنية التي تحتاجها للنجاح في أهداف لياقتك.',
    },
    workout: {
      menu: 'التمارين',
      title: 'برامج تمارين احترافية',
      description:
        'صمم مدربون معتمدون برامج التمارين لدينا لتحقيق أفضل النتائج. سواء كنت مبتدئاً أو رياضياً متقدماً، لدينا البرنامج المناسب لك.',
      detailText:
        'نقدم أنماطاً متنوعة من التمارين تشمل تمارين القوة والكارديو وتمارين HIIT واللياقة الوظيفية وغيرها. كل برنامج مصمم حسب مستواك وأهدافك لضمان تقدم آمن وفعّال.',
      sectionTitle: 'ما يميز تماريننا',
      benefits: [
        'خطط تمارين مخصصة حسب مستوى لياقتك',
        'الوصول إلى معدات ومرافق حديثة',
        'إرشاد من مدربين شخصيين معتمدين',
      ],
      additionalInfo:
        'نحدّث برامج التمارين باستمرار وفق أحدث علوم وتقنيات اللياقة. نتابع تقدمك ونعدّل برنامجك لضمان تحسّن مستمر وتجنب الثبات.',
      ctaTitle: 'ابدأ رحلة التمارين',
      ctaText: 'انضم إلى برامج التمارين لدينا واكتشف الفرق الذي يصنعه التدريب الاحترافي في رحلة لياقتك.',
    },
    courses: {
      menu: 'الدورات عبر الإنترنت',
      title: 'دورات لياقة شاملة عبر الإنترنت',
      description:
        'احصل على تعليم لياقة عالي المستوى من أي مكان. تغطي دوراتنا كل شيء من أساسيات اللياقة إلى تقنيات التدريب المتقدمة والتغذية والعافية.',
      detailText:
        'تعلّم بالسرعة التي تناسبك من خلال مكتبتنا الواسعة من الدورات المصورة والموارد القابلة للتنزيل والمحتوى التفاعلي. يقدّم كل دورة خبراء يتمتعون بسنوات من الخبرة في اللياقة والعافية.',
      sectionTitle: 'مزايا الدورات',
      benefits: [
        'وصول على مدار الساعة إلى دروس مصورة ومواد شاملة',
        'برامج شهادات معترف بها في مجال اللياقة',
        'اختبارات تفاعلية وتمارين تطبيقية',
      ],
      additionalInfo:
        'دوراتنا مثالية لمحبي اللياقة والمدربين الطموحين وكل من يريد تعميق معرفته. احصل على وصول دائم إلى المواد وتحديثاتها.',
      ctaTitle: 'سجّل في الدورات عبر الإنترنت',
      ctaText: 'وسّع معرفتك باللياقة مع دوراتنا التي يقدمها خبراء. ابدأ التعلم اليوم وارتقِ بخبرتك إلى مستوى أعلى.',
    },
    fatloss: {
      menu: 'خسارة الدهون',
      title: 'برامج فعّالة لخسارة الدهون',
      description:
        'حقق خسارة دهون مستدامة مع برامجنا المبنية على أسس علمية. نركز على نتائج صحية طويلة المدى من خلال التغذية السليمة والتمارين وتغيير نمط الحياة.',
      detailText:
        'تجمع برامجنا بين تمارين الكارديو وبناء القوة والإرشاد الغذائي لمساعدتك على حرق الدهون مع الحفاظ على الكتلة العضلية. نعلّمك عادات مستدامة تدوم مدى الحياة.',
      sectionTitle: 'مزايا برنامج خسارة الدهون',
      benefits: [
        'خطط وجبات مخصصة وتدريب غذائي',
        'قياس الأيض وتحليل مكونات الجسم',
        'روتينات تمارين مجربة لحرق الدهون',
      ],
      additionalInfo:
        'لا نؤمن بالحلول السريعة أو الحميات العابرة. يعتمد أسلوبنا على تحقيق عجز في السعرات الحرارية عبر تغذية ذكية وتمارين فعّالة مع الحفاظ على طاقتك وصحتك.',
      ctaTitle: 'ابدأ رحلة خسارة الدهون',
      ctaText: 'غيّر جسمك مع برامجنا المجربة لخسارة الدهون. احصل على الدعم والإرشاد اللازمين لتحقيق نتائج دائمة.',
    },
    diet: {
      menu: 'النظام الغذائي المثالي',
      title: 'خطط تغذية وحميات مخصصة',
      description:
        'التغذية هي أساس النجاح في اللياقة. يعدّ أخصائيو التغذية لدينا خطط وجبات مخصصة تتوافق مع أهدافك وتفضيلاتك ونمط حياتك.',
      detailText:
        'لا يوجد نظام غذائي واحد يناسب الجميع. يعمل معك خبراء التغذية لدينا على وضع خطة غذائية مستدامة يمكنك الالتزام بها طويلاً مع تحقيق أهداف لياقتك.',
      sectionTitle: 'خدمات التغذية',
      benefits: [
        'استشارات فردية مع أخصائيي تغذية',
        'خطط وجبات مخصصة مع وصفات وقوائم تسوق',
        'دعم مستمر وتعديل الخطة عند الحاجة',
      ],
      additionalInfo:
        'تراعي خططنا الغذائية تفضيلاتك وحساسيتك تجاه الأطعمة وميزانيتك وجدولك. نعلّمك كيف تتخذ خيارات صحية وتبني علاقة إيجابية مع الطعام.',
      ctaTitle: 'احصل على نظامك الغذائي المثالي',
      ctaText: 'غذِّ جسمك بالشكل الصحيح مع خطة تغذية مخصصة. ابدأ اليوم بتناول طعام أفضل والشعور بتحسّن.',
    },
    coach: {
      menu: 'مدرب الصحة',
      title: 'تدريب صحي شخصي',
      description:
        'اعمل بشكل فردي مع مدرب صحي مخصص يرشدك في كل جوانب رحلتك نحو العافية. احصل على دعم شخصي ومتابعة ونصائح الخبراء.',
      detailText:
        'يقدّم مدربو الصحة المعتمدون لدينا دعماً شاملاً يغطي اللياقة والتغذية وإدارة التوتر وتحسين النوم وعادات الحياة. إنهم شركاؤك في تحقيق العافية الكاملة.',
      sectionTitle: 'مزايا التدريب الصحي',
      benefits: [
        'جلسات تدريب فردية ومتابعة أسبوعية',
        'نهج شامل يغطي جميع جوانب العافية',
        'متابعة وتحفيز لتبقى على المسار الصحيح',
      ],
      additionalInfo:
        'التدريب الصحي يتجاوز التمارين والنظام الغذائي. نساعدك على بناء عادات مستدامة وتجاوز العقبات وخلق نمط حياة متوازن يدعم صحتك وسعادتك على المدى الطويل.',
      ctaTitle: 'اعمل مع مدرب صحي',
      ctaText: 'احصل على الإرشاد والدعم الشخصي الذي تحتاجه لتغيير صحتك. تواصل مع مدرب اليوم.',
    },
    gain: {
      menu: 'زيادة الوزن',
      title: 'برامج زيادة الوزن الصحية',
      description:
        'ابنِ العضلات وزد وزنك بطريقة صحية. تركز برامجنا على التغذية السليمة وتمارين القوة لمساعدتك على اكتساب كتلة جيدة وبناء جسم أقوى.',
      detailText:
        'سواء كنت نحيفاً بطبيعتك أو تتعافى من مرض أو تسعى لبناء الكتلة العضلية، توفر برامجنا الهيكل والدعم اللازمين لزيادة وزنك بأمان وفعالية.',
      sectionTitle: 'مزايا برنامج زيادة الوزن',
      benefits: [
        'خطط وجبات عالية السعرات لنمو العضلات',
        'برامج تمارين قوة تركز على بناء الكتلة',
        'إرشاد حول المكملات ودعم غذائي',
      ],
      additionalInfo:
        'نساعدك على تحقيق فائض في السعرات عبر أطعمة غنية بالعناصر الغذائية وتمارين مقاومة فعّالة. يضمن أسلوبنا اكتسابك كتلة عضلية جيدة وليس مجرد سعرات فارغة.',
      ctaTitle: 'ابدأ ببناء الكتلة',
      ctaText: 'غيّر شكل جسمك مع برامج زيادة الوزن. احصل على خطة التغذية والتدريب التي تحتاجها لبناء العضلات والقوة.',
    },
  },
};

/** Page labels for these screens (website pages have them in English only). */
export const LABELS = {
  en: { services: 'Services', details: 'Service Details', help: 'Do you need any help?' },
  fr: { services: 'Services', details: 'Détails du service', help: "Besoin d'aide ?" },
  ar: { services: 'الخدمات', details: 'تفاصيل الخدمة', help: 'هل تحتاج إلى مساعدة؟' },
};
