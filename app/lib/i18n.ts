export type Lang = 'fr' | 'ar'

export interface Dict {
  brandName: string
  formTitle: string
  intro: string
  stepLabel: string
  ofLabel: string
  prev: string
  next: string
  submit: string
  submitting: string
  yes: string
  no: string
  optional: string
  themeLight: string
  themeDark: string

  errRequired: string
  errEmail: string
  errUrl: string
  errDrive: string
  errPhone: string
  errNumber: string

  stepTitles: [string, string, string, string]

  companyNameLabel: string
  companyNamePlaceholder: string
  contactNameLabel: string
  contactNamePlaceholder: string
  contactEmailLabel: string
  contactEmailPlaceholder: string
  contactPhoneLabel: string

  websiteQuestion: string
  websiteInfoNo: string
  websiteUrlLabel: string
  websiteUrlPlaceholder: string
  websiteChecking: string
  websiteReachable: string
  websiteUnreachable: string
  websiteHostLabel: string
  websiteHostPlaceholder: string
  websiteAdminEmailLabel: string
  websiteAdminEmailPlaceholder: string

  metaQuestion: string
  metaInfo: string
  metaTeamEmailLabel: string
  metaTeamEmailPlaceholder: string

  developerQuestion: string
  developerNameLabel: string
  developerContactLabel: string

  databaseQuestion: string
  databaseTypeLabel: string
  databaseTypePlaceholder: string
  databaseDriveLabel: string

  mediaQuestion: string
  mediaDriveLabel: string
  drivePlaceholder: string

  idealClientLabel: string
  serviceBenefitLabel: string
  servicePriceLabel: string
  servicePricePlaceholder: string
  serviceDeliveryLabel: string
  notesLabel: string
  notesPlaceholder: string

  advantagesLabel: string
  advantagePlaceholder: string
  disadvantageLabel: string
  budgetLabel: string
  budgetPlaceholder: string

  recapTitle: string
  recapIntro: string
  recapEmpty: string

  duplicateTitle: string
  duplicateBody: string
  duplicateConfirm: string
  duplicateCancel: string

  successTitle: string
  successBody: string

  resumedBanner: string
  serverError: string
}

export const translations: Record<Lang, Dict> = {
  fr: {
    brandName: 'AA ACQUISITION',
    formTitle: "Formulaire d'intake client",
    intro:
      "Ce formulaire vise à identifier les ressources que vous possédez actuellement et celles dont vous avez encore besoin, afin que nous puissions nous préparer efficacement à notre prochaine réunion et accélérer la mise en œuvre du service.",
    stepLabel: 'Étape',
    ofLabel: 'sur',
    prev: 'Précédent',
    next: 'Suivant',
    submit: 'Envoyer le formulaire',
    submitting: 'Envoi en cours...',
    yes: 'Oui',
    no: 'Non',
    optional: 'optionnel',
    themeLight: 'Mode clair',
    themeDark: 'Mode sombre',

    errRequired: 'Ce champ est requis.',
    errEmail: "Format d'email invalide.",
    errUrl: 'URL invalide.',
    errDrive: 'Ce lien ne semble pas être un lien Google Drive valide.',
    errPhone: 'Numéro de téléphone invalide.',
    errNumber: "Merci d'entrer un nombre valide.",

    stepTitles: [
      'Informations générales et site web',
      'Ressources techniques',
      'À propos du service',
      'Avantages concurrentiels et budget',
    ],

    companyNameLabel: "Nom de l'entreprise",
    companyNamePlaceholder: 'Nom de votre entreprise',
    contactNameLabel: 'Nom de la personne de contact',
    contactNamePlaceholder: 'Votre nom complet',
    contactEmailLabel: 'Email',
    contactEmailPlaceholder: 'vous@exemple.com',
    contactPhoneLabel: 'Téléphone',

    websiteQuestion: 'Avez-vous un site web actuellement ?',
    websiteInfoNo:
      "Pas de souci. Nous vous guiderons pendant la réunion pour l'achat du domaine, de l'hébergement, et l'installation de votre site.",
    websiteUrlLabel: 'Lien du site',
    websiteUrlPlaceholder: 'https://votre-site.com',
    websiteChecking: 'Vérification du site...',
    websiteReachable: 'Le site répond correctement.',
    websiteUnreachable: "Nous n'avons pas pu joindre ce site, vérifiez le lien.",
    websiteHostLabel: "Fournisseur d'hébergement et de domaine",
    websiteHostPlaceholder: 'Ex : OVH, GoDaddy, Wix...',
    websiteAdminEmailLabel: 'Email pour nous ajouter comme administrateur du site',
    websiteAdminEmailPlaceholder: 'admin@exemple.com',

    metaQuestion: 'Avez-vous un compte Business Manager sur Meta Ads (Facebook/Instagram) ?',
    metaInfo:
      'Merci de nous ajouter comme Admin depuis la section Gestion des personnes, et de nous donner accès aux Pages Facebook et Instagram, au Pixel, aux Data Sources, au site web lié, et aux comptes publicitaires.',
    metaTeamEmailLabel: 'Email de votre équipe pour vous ajouter',
    metaTeamEmailPlaceholder: 'equipe@exemple.com',

    developerQuestion: 'Avez-vous un développeur dans votre équipe ?',
    developerNameLabel: 'Nom',
    developerContactLabel: 'Email ou téléphone',

    databaseQuestion:
      'Avez-vous une base de données de clients précédents (emails, téléphones, fichiers Excel) ?',
    databaseTypeLabel: 'Type de données que vous possédez',
    databaseTypePlaceholder: 'Ex : emails, téléphones, fichiers Excel...',
    databaseDriveLabel: 'Lien Google Drive où ces données sont partagées',

    mediaQuestion: 'Avez-vous une bibliothèque média (photos ou vidéos utilisables) ?',
    mediaDriveLabel: 'Lien Google Drive ou autre vers ces médias',
    drivePlaceholder: 'https://drive.google.com/...',

    idealClientLabel: 'Décrivez votre client idéal (âge, profession, statut social, sexe...)',
    serviceBenefitLabel:
      'Décrivez le service que vous proposez, du point de vue du bénéfice pour le client, pas de la technique',
    servicePriceLabel: 'Quel est le tarif moyen auquel vous vendez ce service ?',
    servicePricePlaceholder: 'Ex : 500 MAD',
    serviceDeliveryLabel:
      'Comment livrez-vous ce service ? (une fois, mensuel, séances de consultation, service récurrent...)',
    notesLabel: 'Notes additionnelles',
    notesPlaceholder: 'Toute information supplémentaire utile...',

    advantagesLabel: 'Partagez 5 avantages où votre offre surpasse la concurrence',
    advantagePlaceholder: 'Avantage',
    disadvantageLabel: 'Partagez une chose où la concurrence vous surpasse',
    budgetLabel: "Budget quotidien que vous prévoyez d'investir en publicités (en MAD)",
    budgetPlaceholder: 'Ex : 50',

    recapTitle: 'Récapitulatif',
    recapIntro: 'Merci de relire vos réponses avant l\'envoi final.',
    recapEmpty: '—',

    duplicateTitle: 'Une réponse existe déjà',
    duplicateBody:
      'Une soumission complète existe déjà pour cet email. Voulez-vous la remplacer par ces nouvelles réponses ?',
    duplicateConfirm: 'Remplacer',
    duplicateCancel: 'Annuler',

    successTitle: 'Merci !',
    successBody:
      'Merci, vos informations ont bien été reçues. Nous préparons notre prochaine réunion.',

    resumedBanner: 'Nous avons retrouvé votre brouillon, vous pouvez continuer là où vous vous étiez arrêté.',
    serverError: 'Une erreur est survenue, merci de réessayer.',
  },
  ar: {
    brandName: 'AA ACQUISITION',
    formTitle: 'استمارة استقبال العميل',
    intro:
      'تهدف هذه الاستمارة إلى تحديد الموارد التي تتوفرون عليها حاليًا وتلك التي ما زلتم بحاجة إليها، حتى نتمكن من الاستعداد بفعالية لاجتماعنا القادم وتسريع تنفيذ الخدمة.',
    stepLabel: 'الخطوة',
    ofLabel: 'من',
    prev: 'السابق',
    next: 'التالي',
    submit: 'إرسال الاستمارة',
    submitting: 'جارٍ الإرسال...',
    yes: 'نعم',
    no: 'لا',
    optional: 'اختياري',
    themeLight: 'الوضع الفاتح',
    themeDark: 'الوضع الداكن',

    errRequired: 'هذا الحقل مطلوب.',
    errEmail: 'صيغة البريد الإلكتروني غير صحيحة.',
    errUrl: 'الرابط غير صالح.',
    errDrive: 'هذا الرابط لا يبدو رابط Google Drive صالحًا.',
    errPhone: 'رقم الهاتف غير صالح.',
    errNumber: 'يرجى إدخال رقم صالح.',

    stepTitles: [
      'المعلومات العامة والموقع الإلكتروني',
      'الموارد التقنية',
      'حول الخدمة',
      'المزايا التنافسية والميزانية',
    ],

    companyNameLabel: 'اسم الشركة',
    companyNamePlaceholder: 'اسم شركتكم',
    contactNameLabel: 'اسم الشخص المسؤول',
    contactNamePlaceholder: 'اسمكم الكامل',
    contactEmailLabel: 'البريد الإلكتروني',
    contactEmailPlaceholder: 'you@example.com',
    contactPhoneLabel: 'رقم الهاتف',

    websiteQuestion: 'هل لديكم موقع إلكتروني حاليًا؟',
    websiteInfoNo:
      'لا مشكلة. سنرشدكم خلال الاجتماع لشراء النطاق والاستضافة وتركيب موقعكم.',
    websiteUrlLabel: 'رابط الموقع',
    websiteUrlPlaceholder: 'https://votre-site.com',
    websiteChecking: 'جارٍ التحقق من الموقع...',
    websiteReachable: 'الموقع يستجيب بشكل جيد.',
    websiteUnreachable: 'تعذر الوصول إلى هذا الموقع، يرجى التحقق من الرابط.',
    websiteHostLabel: 'مزود الاستضافة والنطاق',
    websiteHostPlaceholder: 'مثال: OVH, GoDaddy, Wix...',
    websiteAdminEmailLabel: 'البريد الإلكتروني لإضافتنا كمسؤول على الموقع',
    websiteAdminEmailPlaceholder: 'admin@example.com',

    metaQuestion: 'هل لديكم حساب Business Manager على Meta Ads (فيسبوك/إنستغرام)؟',
    metaInfo:
      'يرجى إضافتنا كمسؤول (Admin) من قسم إدارة الأشخاص، ومنحنا صلاحية الوصول إلى صفحات فيسبوك وإنستغرام، وPixel، ومصادر البيانات، والموقع المرتبط، وحسابات الإعلانات.',
    metaTeamEmailLabel: 'البريد الإلكتروني لفريقكم لإضافتكم',
    metaTeamEmailPlaceholder: 'equipe@example.com',

    developerQuestion: 'هل لديكم مطوّر ضمن فريقكم؟',
    developerNameLabel: 'الاسم',
    developerContactLabel: 'البريد الإلكتروني أو رقم الهاتف',

    databaseQuestion: 'هل لديكم قاعدة بيانات لعملاء سابقين (بريد إلكتروني، هاتف، ملفات Excel)؟',
    databaseTypeLabel: 'نوع البيانات التي تتوفرون عليها',
    databaseTypePlaceholder: 'مثال: بريد إلكتروني، هواتف، ملفات Excel...',
    databaseDriveLabel: 'رابط Google Drive الذي تتم مشاركة هذه البيانات من خلاله',

    mediaQuestion: 'هل لديكم مكتبة وسائط (صور أو فيديوهات قابلة للاستخدام)؟',
    mediaDriveLabel: 'رابط Google Drive أو غيره لهذه الوسائط',
    drivePlaceholder: 'https://drive.google.com/...',

    idealClientLabel: 'صف العميل المثالي بالنسبة لكم (العمر، المهنة، الوضع الاجتماعي، الجنس...)',
    serviceBenefitLabel:
      'صف الخدمة التي تقدمونها من منظور الفائدة التي يحصل عليها العميل، وليس من الناحية التقنية',
    servicePriceLabel: 'ما هو السعر المتوسط الذي تبيعون به هذه الخدمة؟',
    servicePricePlaceholder: 'مثال: 500 درهم',
    serviceDeliveryLabel: 'كيف تقدمون هذه الخدمة؟ (مرة واحدة، شهريًا، جلسات استشارية، خدمة متكررة...)',
    notesLabel: 'ملاحظات إضافية',
    notesPlaceholder: 'أي معلومة إضافية مفيدة...',

    advantagesLabel: 'شاركونا 5 مزايا يتفوق فيها عرضكم على المنافسين',
    advantagePlaceholder: 'الميزة',
    disadvantageLabel: 'شاركونا نقطة واحدة يتفوق فيها المنافسون عليكم',
    budgetLabel: 'الميزانية اليومية التي تعتزمون استثمارها في الإعلانات (بالدرهم المغربي)',
    budgetPlaceholder: 'مثال: 50',

    recapTitle: 'ملخص الإجابات',
    recapIntro: 'يرجى مراجعة إجاباتكم قبل الإرسال النهائي.',
    recapEmpty: '—',

    duplicateTitle: 'توجد إجابة مُرسلة مسبقًا',
    duplicateBody:
      'توجد بالفعل استمارة مكتملة مرتبطة بهذا البريد الإلكتروني. هل تريدون استبدالها بهذه الإجابات الجديدة؟',
    duplicateConfirm: 'استبدال',
    duplicateCancel: 'إلغاء',

    successTitle: 'شكرًا لكم!',
    successBody: 'تم استلام معلوماتكم بنجاح. نحن بصدد التحضير لاجتماعنا القادم.',

    resumedBanner: 'لقد وجدنا مسودة سابقة، يمكنكم المتابعة من حيث توقفتم.',
    serverError: 'حدث خطأ، يرجى المحاولة مجددًا.',
  },
}
