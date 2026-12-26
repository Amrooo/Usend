import { motion, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect, useMemo } from 'react';
import React from 'react';
import { Screen } from '../types';
import { 
  ArrowRight, Globe2, ChevronDown, ArrowUp, ArrowDown, Zap, Smartphone, Shield, 
  ChevronLeft, ChevronRight, XCircle, Truck, Package, Plane, Warehouse, 
  Bot, Star, Users, Calculator, Check, MapPin, Play, Pause, Plus, Building, 
  ArrowUpRight, Phone, Award, ShieldAlert, HelpCircle, Lock, Mail, Loader2, Anchor, LogOut, Bell, Menu, X,
  Search, Sparkles, Code2, Coins, Compass, Layers, MessageSquare
} from 'lucide-react';
import { signInWithEmailAndPassword, signInAnonymously } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { calculateFreightBreakdown } from '../lib/shipmentPricingEngine';
import { isUaeRemoteArea } from '../lib/geoUtils';
import LogoIcon from '../components/LogoIcon';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TiltCard from '../components/TiltCard';
import { useLenis } from '../components/SmoothScroll';

const SmartChatbot = React.lazy(() => import('../components/SmartChatbot'));
const LoginModal = React.lazy(() => import('../components/LoginModal'));
const GuestOrderModal = React.lazy(() => import('../components/GuestOrderModal'));
const OrderWizard = React.lazy(() => import('../components/OrderWizard'));
import uaeFlag from '../assets/uae-flag.jpg';
import heroTruck from '../assets/hero-truck.png';
import shipmentImg from '../assets/shipment.png';
import sectorContainer from '../assets/sector-container.png';
import ctaCargoShip from '../assets/cta-cargo-ship.png';
import heroCourierRider from '../assets/hero-truck.png';
import heroDubaiSkyline from '../assets/sector-container.png';
import heroVideo from '../assets/hero-video.mp4';
import aiFaceIcon from '../assets/ai.png';

const AiFace3DIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <img src={aiFaceIcon} alt="AI Chatbot" className={`object-contain ${className}`} />
);

interface LandingPageProps {
  onNavigate: (screen: Screen) => void;
}

const landingTranslations = {
  en: {
    navServices: 'Services',
    navPortals: 'Ecosystem Portals',
    navEstimator: 'Live Estimator',
    navTeam: 'Our Team',
    navFaq: 'FAQ',
    adminAccess: 'Admin Portal',
    hubAccess: 'Hub Access',
    heroBadge: 'Multi-Courier E-Commerce Shipping Gateway',
    heroTitle: 'Unified Courier Hub For E-Commerce',
    heroDesc: 'Usend Logistics is a central hub connecting online merchants and users with last-mile couriers to deliver products seamlessly. Provide recipient details, designate item prices, and choose payment modes in one unified dashboard. Dispatch via integrated channels like Aramex, Noon, Fetchr, DHL, and FedEx.',
    btnDownloadApp: 'Download App',
    btnLearnMore: 'Get Pricing Estimate',
    aboutCaption: 'About Usend Gateway',
    aboutTitle: 'Connect Online Shops & Custom API Dispatches to UAE Courier Networks.',
    aboutDesc: 'Enter receiver parameters, set the exact payment value you want to collect, and determine options for cash or card. Integrated services like Aramex, Noon, and Fetchr automatically route jobs to verified carrier networks for fast delivery.',
    aboutAchievement: '98.5% On-Time Delivery Across UAE Domestic Networks',
    statIndigenous: '15K+ Active Store Merchants',
    statTons: '5M+ Waybills Generated',
    statClients: '98%+ Courier SLA Met',
    servicesBadge: 'Unified Gateway',
    servicesTitle: 'One integration. Connected courier channels.',
    servicesDesc: 'From establishing customer delivery addresses and collecting custom cash payouts to multi-carrier dispatch, Usend Logistics powers the complete logistics loop.',
    portalsBadge: 'All-In-One Unified Ecosystem',
    portalsTitle: 'Connected Ports For UAE E-Commerce Deliveries',
    portalsDesc: 'Gain direct access to respective interfaces built precisely for portal merchants, active driver fleets, retail customers, and country-wide administrators.',
    portalPersonalTitle: 'Customer App Tracking',
    portalPersonalDesc: 'Got an incoming parcel? View delivery coordinates, and communicate with delivery couriers live.',
    portalPersonalBtn: 'Access Customer Area',
    portalBusinessTitle: 'Merchant Portal Core',
    portalBusinessDesc: 'Consolidate e-commerce orders, sync Shopify catalogs, design & print custom bulk waybills, and request instant COD balance payouts.',
    portalBusinessBtn: 'Open Merchant Workspace',
    portalCourierTitle: 'Driver Dispatch Terminal',
    portalCourierDesc: 'UAE courier driver companion app. Route optimization, digital signature proof, and real-time COD invoice settlement on-the-go.',
    portalCourierBtn: 'Driver App View',
    portalAdminTitle: 'Admin Portal',
    portalAdminTitleDesc: 'Complete overview of active courier performance rates, live driver GPS coordinates, system parameter configuration, and COD ledger control.',
    portalAdminBtn: 'Open Admin Portal',
    estimatorBadge: 'Shipping Calculator',
    estimatorTitle: 'Compare Domestic Shipping Rates',
    estimatorDesc: 'Select pickup and destination Emirates. Instantly compare UAE domestic couriers and see estimated transit speeds.',
    pricingSource: 'Emirate of Origin',
    pricingTarget: 'Destination Emirate',
    pricingWeight: 'Weight Limit (KG)',
    pricingWidth: 'Width (CM)',
    pricingLength: 'Length (CM)',
    pricingEstimateBtn: 'Compare Domestic Rates',
    howBadge: 'Automated Operations',
    howTitle: 'Synchronize and Settle Every Order With Absolute Precision',
    howStep1Num: '01',
    howStep1Title: 'Identify Receivers & Decide Pricing',
    howStep1Desc: 'Input recipient credentials, delivery destinations, and specify package price details and optimal payout methods for COD/Prepaid.',
    howStep2Num: '02',
    howStep2Title: 'Integrated Courier Selection',
    howStep2Desc: 'Choose the courier that fits. Route your shipments directly via Aramex, Noon, Fetchr, DHL, or FedEx integrated APIs.',
    howStep3Num: '03',
    howStep3Title: 'On-Demand Local Driver Assignment',
    howStep3Desc: 'Verified driver fleets accept pending Usend dispatch orders via the Courier Terminal, initiating optimized navigation and live tracking.',
    howStep4Num: '04',
    howStep4Title: 'Instant COD Settlement',
    howStep4Desc: 'Cash-on-Delivery collections are automatically updated on your merchant ledger. Settle and withdraw payments straight to your bank account.',
    teamBadge: 'The Shipping Builders',
    teamTitle: 'Meet the Builders of Smart Logistics',
    teamDesc: 'Our success starts with our people. Meet the logistics engineers and software architects building the future of UAE e-commerce parcel routing.',
    teamSlogan: 'Skilled Experts in Logistics and E-Commerce Integration. Delivering GCC Domestic Excellence.',
    faqBadge: 'Common Questions',
    faqTitle: 'Frequently Answered Questions',
    faq1Q: 'How does Usend integrate with my existing online store?',
    faq1A: 'We support one-click API integrations for WooCommerce, Shopify, Magento, and Wix. Once connected, orders are synced in real-time, allowing immediate waybill generation.',
    faq2Q: 'Do you support international parcel shipping?',
    faq2A: 'International shipping across GCC states (Riyadh, Doha, Bahrain, Muscat) and worldwide is currently under construction and is marked as "Coming Soon" with live trials launching next quarter.',
    faq3Q: 'How can I track my domestic shipping progress?',
    faq3A: 'Our system generates live tracking links for consumers. Or simply enter your order code starting with "REQ-" straight into our built-in Support Bot.',
    faq4Q: 'How do e-commerce cash on delivery (COD) payouts work?',
    faq4A: 'Our smart wallet tracks driver feedback instantly. Once the receiver confirms signature and pays, the amount is credited to your Merchant Wallet to withdraw anytime.',
    footerLead: 'Accelerate E-Commerce Deliveries & Settle Payments Instantly',
    footerLeadDesc: 'Link your store with our multi-courier aggregator and optimize your delivery operational speed.',
    copyright: '© 2026 USEND LOGISTICS TECHNOLOGIES. REGULATION COMPLIANT IN UAE.',
    botGreeting: 'Hello! I am Usend AI Assistant. Enter any Order Number (e.g., REQ-1001) to track your delivery, or ask about our e-commerce integrations.',
    smartSolutionsTitle: 'Smart Solutions',
    smartSolutionsForShipping: 'for Shipping',
    smartSolutionsDesc: 'Usend Logistics offers shipping tools that simplify logistics for modern businesses',
    startNowBtn: 'Start Now',
    talkToSalesBtn: 'Talk to Sales',
    aboutUsCaption: 'About Usend Gateway',
    aboutUsTitle: 'About Us',
    successRate: 'Success Rate In On-Time Product Delivery',
  },
  ar: {
    navServices: 'الخدمات',
    navPortals: 'بوابات المنظومة',
    navEstimator: 'حاسبة الشحن',
    navTeam: 'فريق العمل',
    navFaq: 'الأسئلة الشائعة',
    adminAccess: 'لوحة الإدارة',
    hubAccess: 'تسجيل الدخول',
    heroBadge: 'بوابة الشحن الموحدة للمتاجر الإلكترونية وشبكات التوصيل',
    heroTitle: 'مركزك اللوجستي المتكامل لإدارة التجارة الإلكترونية',
    heroDesc: 'منصة "يو سند" هي بوابتك المركزية التي تربط المتاجر والعملاء بأفضل مزودي الخدمات اللوجستية. تتيح لك المنصة إدارة تفاصيل الشحنات، تحديد الأسعار، وتخصيص خيارات الدفع من لوحة تحكم واحدة. وجه طلباتك بسلاسة إلى شركاء الشحن مثل أرامكس، أو اعتمد على أسطولنا المحلي من السائقين لتوصيل فوري وفعّال.',
    btnDownloadApp: 'حمل التطبيق',
    btnLearnMore: 'احسب تكلفة الشحن',
    aboutCaption: 'عن منصة "يو سند"',
    aboutTitle: 'حلقة الوصل الذكية بين المتاجر الإلكترونية وشبكات التوصيل في الإمارات.',
    aboutDesc: 'أدخل بيانات المستلم، حدد قيمة التحصيل (COD)، واختر طريقة الدفع المناسبة. يضمن لك نظامنا المتكامل توجيه الشحنات تلقائياً عبر شركائنا الموثوقين، أو إسنادها فورياً لسائقينا المحليين لضمان سرعة التوصيل.',
    aboutAchievement: 'نسبة نجاح 98.5٪ في دقة تسليم الشحنات داخل الإمارات',
    statIndigenous: 'أكثر من 15,000 متجر نشط',
    statTons: 'أكثر من 5 ملايين بوليصة مصدرة',
    statClients: 'رضا عملاء يتجاوز 98٪',
    servicesBadge: 'بوابة موحدة للخدمات اللوجستية',
    servicesTitle: 'تكامل برمجي واحد.. خيارات شحن لا حصر لها.',
    servicesDesc: 'بدءاً من إدارة عناوين العملاء وعمليات الدفع عند الاستلام، وصولاً إلى توجيه السائقين بشكل فوري، "يو سند" تدير دورتك اللوجستية بالكامل.',
    portalsBadge: 'منظومة متكاملة',
    portalsTitle: 'بوابات مخصصة لتلبية احتياجات التجارة الإلكترونية',
    portalsDesc: 'تمتع بوصول مباشر وواجهات مصممة خصيصاً للمتاجر، أساطيل التوصيل، العملاء، ومسؤولي النظام.',
    portalPersonalTitle: 'تطبيق تتبع الشحنات للعملاء',
    portalPersonalDesc: 'هل تنتظر شحنة؟ تتبع موقعها بدقة وتواصل مع مندوب التوصيل في الوقت الفعلي.',
    portalPersonalBtn: 'بوابة العملاء',
    portalBusinessTitle: 'لوحة تحكم التجار',
    portalBusinessDesc: 'أدر طلبات متجرك، زامن منتجاتك، اطبع بوليصات الشحن المجمعة، واستلم أموال التحصيل (COD) بضغطة زر.',
    portalBusinessBtn: 'بوابة المتاجر',
    portalCourierTitle: 'تطبيق مندوبي التوصيل',
    portalCourierDesc: 'الرفيق الرقمي لمندوبي التوصيل. تحسين مسارات الرحلة، إثبات التسليم الرقمي، وتسوية الفواتير فورياً.',
    portalCourierBtn: 'بوابة السائقين',
    portalAdminTitle: 'لوحة الإدارة المركزية',
    portalAdminTitleDesc: 'إشراف شامل على أداء شركات الشحن، تتبع مباشر لمواقع السائقين، تحكم بإعدادات النظام، وإدارة السجلات المالية.',
    portalAdminBtn: 'بوابة الإدارة',
    estimatorBadge: 'حاسبة الشحن',
    estimatorTitle: 'قارن أسعار الشحن المحلي بسهولة',
    estimatorDesc: 'حدد وجهة الانطلاق والوصول داخل الإمارات، وقارن بين أسعار شركات الشحن وأوقات التوصيل المقدرة بلمحة بصر.',
    pricingSource: 'منطقة الاستلام',
    pricingTarget: 'منطقة التسليم',
    pricingWeight: 'الوزن (كجم)',
    pricingWidth: 'العرض (سم)',
    pricingLength: 'الطول (سم)',
    pricingEstimateBtn: 'احسب أسعار الشحن',
    howBadge: 'عمليات لوجستية مؤتمتة',
    howTitle: 'مزامنة وتسوية لكل شحنة بدقة متناهية',
    howStep1Num: '01',
    howStep1Title: 'تحديد المستلم والتسعير',
    howStep1Desc: 'أدخل بيانات المستلم وعنوانه، وحدد تفاصيل الدفع سواء كان الدفع مسبقاً أو عند الاستلام (COD).',
    howStep2Num: '02',
    howStep2Title: 'اختيار مسار الشحن',
    howStep2Desc: 'اختر شركة الشحن الأنسب. قم بتوجيهها لأرامكس للتتبع الخارجي، أو لأسطول "يو سند" المحلي للتوصيل المباشر.',
    howStep3Num: '03',
    howStep3Title: 'الإسناد الفوري للسائقين',
    howStep3Desc: 'يستقبل السائقون الطلبات المعلقة عبر تطبيقهم، لتبدأ رحلة التوصيل مع توجيه ذكي وتتبع مباشر.',
    howStep4Num: '04',
    howStep4Title: 'تسوية مالية فورية',
    howStep4Desc: 'تُضاف مبالغ الدفع عند الاستلام (COD) تلقائياً لمحفظتك. سدد رسومك واسحب أرباحك لحسابك البنكي متى شئت.',
    teamBadge: 'خبراء اللوجستيات',
    teamTitle: 'تعرف على بناة شبكتنا الذكية',
    teamDesc: 'نجاحنا ينبع من فريقنا. تواصل مع مهندسينا اللوجستيين ومطوري البرمجيات الذين يرسمون مستقبل التوصيل في الإمارات.',
    teamSlogan: 'نخبة من الخبراء في اللوجستيات والتجارة الإلكترونية، لضمان أعلى مستويات الخدمة المحلية.',
    faqBadge: 'الأسئلة الشائعة',
    faqTitle: 'استفسارات وحلول لوجستية',
    faq1Q: 'كيف أرتبط منصة "يو سند" بمتجري الإلكتروني؟',
    faq1A: 'نوفر ربطاً سريعاً ومباشراً لمعظم المنصات مثل شوبيفاي، ووكومرس، وماجنتو. بمجرد الربط، تُزامن الطلبات وتُصدر البوليصات آلياً.',
    faq2Q: 'هل تدعمون الشحن الدولي؟',
    faq2A: 'خدمة الشحن الدولي لدول الخليج وغيرها قيد التطوير حالياً، وسنطلق المرحلة التجريبية قريباً.',
    faq3Q: 'كيف يمكنني تتبع حالة شحنتي؟',
    faq3A: 'يُرسل نظامنا روابط تتبع مباشرة للمستلمين، أو يمكنك إدخال رقم الطلب (مثل REQ-1001) في المساعد الآلي لتتبعها فوراً.',
    faq4Q: 'كيف يتم تحصيل أموال الدفع عند الاستلام (COD)؟',
    faq4A: 'يرصد نظامنا تأكيد السائق للتسليم فوراً، وبمجرد دفع المستلم وتوقيعه، يُضاف المبلغ لمحفظتك لتقوم بسحبه لاحقاً.',
    footerLead: 'سرّع وتيرة شحناتك واستلم أرباحك فوراً',
    footerLeadDesc: 'اربط متجرك بمنصتنا اللوجستية المتقدمة واستمتع بسرعة وموثوقية التوصيل.',
    copyright: '© 2026 جميع الحقوق محفوظة لشركة "يو سند" للأنظمة اللوجستية. مرخصة للعمل في دولة الإمارات العربية المتحدة.',
    botGreeting: 'أهلاً بك! أنا المساعد الآلي لـ "يو سند". أدخل رقم الطلب (مثل REQ-1001) لتتبعه، أو اسألني عن خدمات الربط لمتاجرك.',
    smartSolutionsTitle: 'حلول ذكية مخصصة لـ',
    smartSolutionsForShipping: 'عمليات الشحن',
    smartSolutionsDesc: 'توفر "يو سند" أدوات مبتكرة تسهّل إدارة العمليات اللوجستية لشركتك.',
    startNowBtn: 'ابدأ الآن',
    talkToSalesBtn: 'تواصل مع المبيعات',
    aboutUsCaption: 'عن منصة "يو سند"',
    aboutUsTitle: 'من نحن',
    successRate: 'نسبة النجاح في التوصيل في الوقت المحدد',
  },
  ru: {
    navServices: 'Услуги',
    navPortals: 'Порталы экосистемы',
    navEstimator: 'Калькулятор доставки',
    navTeam: 'Наша команда',
    navFaq: 'Частые вопросы',
    adminAccess: 'Портал администратора',
    hubAccess: 'Вход в систему',
    heroBadge: 'Мультикурьерский шлюз для электронной коммерции',
    heroTitle: 'Единый логистический хаб для e-commerce',
    heroDesc: 'Usend Logistics — центральный хаб, объединяющий интернет-магазины и клиентов с курьерскими службами последней мили для бесперебойной доставки. Указывайте данные получателя, назначайте стоимость и выбирайте способы оплаты в единой панели. Отправляйте через интеграции с Aramex, Noon, Fetchr, DHL и FedEx.',
    btnDownloadApp: 'Скачать приложение',
    btnLearnMore: 'Рассчитать стоимость',
    aboutCaption: 'О платформе Usend',
    aboutTitle: 'Подключение интернет-магазинов и API-отправок к курьерским сетям ОАЭ.',
    aboutDesc: 'Вводите данные получателя, устанавливайте точную сумму для наложенного платежа и выбирайте оплату наличными или картой. Интегрированные службы, такие как Aramex, Noon и Fetchr, автоматически распределяют задания по проверенным сетям перевозчиков для быстрой доставки.',
    aboutAchievement: '98.5% своевременных доставок по всей сети в ОАЭ',
    statIndigenous: '15K+ активных магазинов и мерчантов',
    statTons: '5M+ сгенерированных накладных',
    statClients: '98%+ соблюдение курьерских SLA',
    servicesBadge: 'Единый шлюз',
    servicesTitle: 'Одна интеграция. Все курьерские каналы.',
    servicesDesc: 'От автоматического ввода адресов клиентов и сбора наличных до мультикурьерской отправки — Usend обеспечивает полный логистический цикл.',
    portalsBadge: 'Единая экосистема «все-в-одном»',
    portalsTitle: 'Специализированные порталы для e-commerce доставки в ОАЭ',
    portalsDesc: 'Получите прямой доступ к интерфейсам, разработанным специально для мерчантов, водителей автопарка, розничных покупателей и администраторов сети.',
    portalPersonalTitle: 'Отслеживание для клиентов',
    portalPersonalDesc: 'Ожидаете посылку? Просматривайте координаты доставки на карте и связывайтесь с курьером в режиме реального времени.',
    portalPersonalBtn: 'Кабинет клиента',
    portalBusinessTitle: 'Основной портал мерчанта',
    portalBusinessDesc: 'Объединяйте заказы из интернет-магазинов, синхронизируйте каталоги, создавайте и печатайте накладные, запрашивайте мгновенные выплаты COD.',
    portalBusinessBtn: 'Рабочее пространство мерчанта',
    portalCourierTitle: 'Диспетчерский терминал водителя',
    portalCourierDesc: 'Приложение для курьеров и водителей в ОАЭ: оптимизация маршрутов, цифровая подпись при вручении и мгновенный расчет наложенного платежа.',
    portalCourierBtn: 'Приложение водителя',
    portalAdminTitle: 'Панель администратора',
    portalAdminTitleDesc: 'Полный обзор эффективности курьерских служб, GPS-координаты водителей на карте, настройка параметров системы и контроль главной книги COD.',
    portalAdminBtn: 'Открыть админ-панель',
    estimatorBadge: 'Калькулятор доставки',
    estimatorTitle: 'Сравните тарифы на доставку по ОАЭ',
    estimatorDesc: 'Выберите эмираты отправления и назначения. Мгновенно сравните тарифы внутренних курьерских служб ОАЭ и узнайте расчетное время доставки.',
    pricingSource: 'Эмират отправления',
    pricingTarget: 'Эмират назначения',
    pricingWeight: 'Вес (кг)',
    pricingWidth: 'Ширина (см)',
    pricingLength: 'Длина (см)',
    pricingEstimateBtn: 'Сравнить тарифы по ОАЭ',
    howBadge: 'Автоматизированные операции',
    howTitle: 'Синхронизация и расчет по каждому заказу с абсолютной точностью',
    howStep1Num: '01',
    howStep1Title: 'Укажите получателя и параметры оплаты',
    howStep1Desc: 'Введите контактные данные получателя, адрес доставки, стоимость посылки и предпочтительный способ расчета (наложенный платеж / предоплата).',
    howStep2Num: '02',
    howStep2Title: 'Выбор подходящей курьерской службы',
    howStep2Desc: 'Выберите оптимального перевозчика. Отправляйте грузы напрямую через интегрированные API Aramex, Noon, Fetchr, DHL или FedEx.',
    howStep3Num: '03',
    howStep3Title: 'Назначение местного курьера по запросу',
    howStep3Desc: 'Проверенные водители принимают заказы через терминал курьера Usend, запуская оптимизированный маршрут и живое отслеживание.',
    howStep4Num: '04',
    howStep4Title: 'Мгновенные выплаты наложенного платежа (COD)',
    howStep4Desc: 'Собранные наличные средства автоматически фиксируются в балансе мерчанта. Выводите деньги прямо на банковский счет.',
    teamBadge: 'Создатели логистики',
    teamTitle: 'Познакомьтесь с разработчиками умной логистики',
    teamDesc: 'Наш успех строится на людях. Инженеры логистики и архитекторы программного обеспечения создают будущее маршрутизации посылок в ОАЭ.',
    teamSlogan: 'Эксперты в логистике и интеграциях для электронной коммерции. Стандарты качества в странах Персидского залива.',
    faqBadge: 'Вопросы и ответы',
    faqTitle: 'Часто задаваемые вопросы',
    faq1Q: 'Как Usend интегрируется с моим интернет-магазином?',
    faq1A: 'Мы поддерживаем интеграцию в один клик для WooCommerce, Shopify, Magento и Wix. После подключения заказы синхронизируются в реальном времени, обеспечивая мгновенную печать накладных.',
    faq2Q: 'Поддерживаете ли вы международную доставку посылок?',
    faq2A: 'Международная доставка по странам Персидского залива (Эр-Рияд, Доха, Бахрейн, Маскат) и по всему миру находится в разработке (статус «Скоро»), запуск пилотных рейсов планируется в следующем квартале.',
    faq3Q: 'Как отслеживать перемещение внутренней отправки?',
    faq3A: 'Наша система создает ссылки на онлайн-трекинг для покупателей. Также вы можете просто ввести номер заказа (начинается с «REQ-») прямо в нашем чат-боте поддержки.',
    faq4Q: 'Как происходят выплаты наложенного платежа (COD)?',
    faq4A: 'Наш умный кошелек моментально фиксирует статус от курьера. Как только получатель расписывается и оплачивает заказ, сумма зачисляется на ваш баланс мерчанта и готова к выводу в любой момент.',
    footerLead: 'Ускоряйте e-commerce доставки и получайте выплаты мгновенно',
    footerLeadDesc: 'Подключите ваш магазин к мультикурьерскому агрегатору и оптимизируйте скорость логистических операций.',
    copyright: '© 2026 USEND LOGISTICS TECHNOLOGIES. ЛИЦЕНЗИРОВАНО В ОАЭ.',
    botGreeting: 'Здравствуйте! Я ИИ-ассистент Usend. Введите номер заказа (например, REQ-1001) для отслеживания или задайте вопрос о наших интеграциях.',
    smartSolutionsTitle: 'Умные решения',
    smartSolutionsForShipping: 'для доставки',
    smartSolutionsDesc: 'Usend Logistics предоставляет современные инструменты, упрощающие логистику для растущего бизнеса',
    startNowBtn: 'Начать сейчас',
    talkToSalesBtn: 'Связаться с отделом продаж',
    aboutUsCaption: 'О платформе Usend',
    aboutUsTitle: 'О нас',
    successRate: 'Показатель своевременной доставки заказов'
  }
};

const LandingPage = ({ onNavigate }: LandingPageProps) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage, isRTL, tr } = useLanguage();
  
  // Unified Login Modal State
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginRole, setLoginRole] = useState<'merchant' | 'user'>('merchant');
  const [loginEmail, setLoginEmail] = useState('merchant@usend.com');
  const [loginPassword, setLoginPassword] = useState('password');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // Guest Order Modal State
  const [guestModalOpen, setGuestModalOpen] = useState(false);
  const [loginInitialEmail, setLoginInitialEmail] = useState('');
  const [loginTrackingNotice, setLoginTrackingNotice] = useState<string | null>(null);

  // Real Notifications State & Logic
  const [readNotifIds, setReadNotifIds] = useState<string[]>([]);
  const [clearedNotifIds, setClearedNotifIds] = useState<string[]>([]);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);


  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);

    let redirectScreen: Screen = 'merchant_dashboard';
    if (loginRole === 'user' || (loginRole as string) === 'driver') redirectScreen = 'user_dashboard';

    try {
      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
      setLoginModalOpen(false);
      onNavigate(redirectScreen);
    } catch (err: any) {
      setLoginError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoginLoading(false);
    }
  };

  const content = landingTranslations[language as 'en' | 'ar' | 'ru'] || landingTranslations.en;
  
  const [estSource, setEstSource] = useState('DXB');
  const [estTarget, setEstTarget] = useState('DXB');
  const [estWeight, setEstWeight] = useState(1);
  const [estWidth, setEstWidth] = useState(20);
  const [estLength, setEstLength] = useState(20);
  const [estHeight, setEstHeight] = useState(20);
  const [estIsExpress, setEstIsExpress] = useState(false);
  
  const [calculating, setCalculating] = useState(false);
  const [tariffTier, setTariffTier] = useState<'merchant' | 'guest'>('merchant');
  const [estimateResults, setEstimateResults] = useState<{
    courier: string;
    basePrice: number;
    weightSurcharge: number;
    volumeSurcharge: number;
    totalPrice: number;
    duration: string;
    routeType: string;
    isAvailable?: boolean;
    hasIntegration?: boolean;
    restrictionMsg?: string | null;
  }[]>([
    {
      courier: 'Noon',
      basePrice: 25,
      weightSurcharge: 0,
      volumeSurcharge: 0,
      totalPrice: 26.25,
      duration: 'Same-Day On-Demand (1-3 hrs)',
      routeType: 'Hyperlocal Courier (Noon RoD)',
      isAvailable: true,
      hasIntegration: true
    },
    {
      courier: 'Aramex',
      basePrice: 30,
      weightSurcharge: 0,
      volumeSurcharge: 0,
      totalPrice: 31.50,
      duration: 'Next-Day Guaranteed (24-48h)',
      routeType: 'Domestic Express (7 Emirates)',
      isAvailable: true,
      hasIntegration: true
    },
    {
      courier: 'FedEx',
      basePrice: 20,
      weightSurcharge: 0,
      volumeSurcharge: 0,
      totalPrice: 21.00,
      duration: '1-2 Days Standard Express',
      routeType: 'Domestic Express',
      isAvailable: true,
      hasIntegration: true
    },
    {
      courier: 'DHL',
      basePrice: 30,
      weightSurcharge: 0,
      volumeSurcharge: 0,
      totalPrice: 31.50,
      duration: 'Same-Day 2-4 Hours',
      routeType: 'Premium Express',
      isAvailable: true,
      hasIntegration: true
    }
  ]);

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [faqCategory, setFaqCategory] = useState<'all' | 'integrations' | 'shipping' | 'cod' | 'tracking'>('all');
  const [faqSearch, setFaqSearch] = useState('');
  const { scrollTo: lenisScrollTo } = useLenis();

  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);

  // Mobile viewport detection for lightweight slider rendering
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [heroVideoSrc, setHeroVideoSrc] = useState<string | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Desktop only: load hero video dynamically so mobile devices never download the 2.5MB asset
  useEffect(() => {
    if (!isMobile && !heroVideoSrc) {
      import('../assets/hero-video.mp4')
        .then((mod) => setHeroVideoSrc(mod.default))
        .catch((err) => console.warn('Hero video load skipped:', err));
    }
  }, [isMobile, heroVideoSrc]);

  const heroSlides = useMemo(() => [
    {
      type: 'image',
      image: heroCourierRider,
      objectPosition: 'center',
      titleEn: 'Smart Express Courier Dispatch Across UAE',
      titleAr: 'توصيل ذكي وفوري في دبي وكافة أنحاء الإمارات',
      titleRu: 'Умная экспресс-доставка курьерами по всей территории ОАЭ',
      descEn: 'On-demand couriers, real-time GPS routing, and instant last-mile delivery with Noon, Aramex & Careem fleets.',
      descAr: 'مناديب توصيل عند الطلب، مسارات ذكية عبر الـ GPS، وتوصيل فوري للميل الأخير عبر كبرى أساطيل التوصيل في الدولة.',
      descRu: 'Курьеры по запросу, умная маршрутизация через GPS и мгновенная доставка последней мили с ведущими автопарками.',
    },
    {
      type: 'image',
      image: heroDubaiSkyline,
      opacity: 0.95,
      objectPosition: 'center',
      titleEn: 'Next-Generation Logistics Infrastructure',
      titleAr: 'بنية لوجستية متطورة لربط مدن الإمارات',
      titleRu: 'Логистическая инфраструктура нового поколения в ОАЭ',
      descEn: 'Connecting merchants, courier fleets, and recipients across the Emirates with 24/7 live telemetry.',
      descAr: 'ربط متكامل بين التجار، أساطيل الشحن، والمستلمين في كافة أرجاء الدولة مع تتبع حي على مدار الساعة.',
      descRu: 'Объединение мерчантов, курьерских служб и получателей во всех эмиратах с круглосуточным онлайн-трекингом.',
    },
    {
      type: 'image',
      image: uaeFlag,
      titleEn: 'Proudly serving businesses across all of the UAE',
      titleAr: 'نفخر بخدمة الشركات في جميع أنحاء دولة الإمارات العربية المتحدة',
      titleRu: 'С гордостью обслуживаем бизнес по всей территории ОАЭ',
      descEn: 'With state-of-the-art logistics infrastructure, we make the impossible possible.',
      descAr: 'من خلال البنية التحتية اللوجستية الحديثة، نجعل المستحيل ممكناً.',
      descRu: 'Благодаря передовой логистической инфраструктуре мы делаем невозможное возможным.',
    },
    {
      type: (!isMobile && heroVideoSrc) ? 'video' : 'image',
      video: heroVideoSrc || '',
      image: heroTruck,
      titleEn: 'Smart shipping infrastructure built for tomorrow',
      titleAr: 'بنية تحتية للشحن الذكي مبنية للمستقبل',
      titleRu: 'Интеллектуальная инфраструктура доставки будущего',
      descEn: 'Optimize your logistics lifecycle with direct API and driver-companion connections.',
      descAr: 'حسن دورة حياة الخدمات اللوجستية الخاصة بك مع الاتصال المباشر للواجهة البرمجية والسائق.',
      descRu: 'Оптимизируйте логистический цикл с помощью прямой интеграции API и приложений для водителей.',
    },
    {
      type: 'image',
      image: ctaCargoShip,
      titleEn: 'Taking your cargo further, faster, and more securely',
      titleAr: 'نأخذ شحنتك إلى أبعد من ذلك، أسرع، وبأمان أكبر',
      titleRu: 'Доставляем ваши грузы дальше, быстрее и безопаснее',
      descEn: 'We are your dependable partner for delivering your precious items and ensuring your products reach their destination safely.',
      descAr: 'نحن شريكك الموثوق به لتسليم أغراضك الثمينة وضمان وصول منتجاتك إلى وجهتها بأمان.',
      descRu: 'Мы — ваш надежный партнер по бережной доставке ценных отправлений и гарантированной сохранности заказов.',
    }
  ], [isMobile, heroVideoSrc]);

  useEffect(() => {
    if (isMobile || heroPaused) return;
    const interval = setInterval(() => {
      setHeroSlideIdx(prev => (prev + 1) % heroSlides.length);
    }, 7500);
    return () => clearInterval(interval);
  }, [heroSlides.length, isMobile, heroPaused]);

  const { activeRequests, allOrders, signIn, setUser, user, signOut, courierConfigs, settings } = useApp();

  // Dynamic Real Notifications derived from authenticated user & active orders
  const notifications = useMemo(() => {
    if (!user) return [];

    const list = (allOrders && allOrders.length) ? allOrders : activeRequests;
    const userOrders = list.filter(r => 
      r.userId === user.uid || 
      r.id?.includes(user.uid || '') || 
      user.role === 'admin' || 
      user.role === 'merchant'
    );

    const generated: Array<{
      id: string;
      titleEn: string;
      titleAr: string;
      descEn: string;
      descAr: string;
      timeEn: string;
      timeAr: string;
      read: boolean;
      type: 'order' | 'wallet' | 'courier' | 'system' | 'api';
    }> = [];

    generated.push({
      id: `welcome-${user.uid || user.id || 'usr'}`,
      titleEn: `System Active for ${user.name || 'Account'}`,
      titleAr: `النظام نشط لحساب ${user.name || 'المستخدم'}`,
      descEn: `Connected to Aramex & Noon RoD dispatch network.`,
      descAr: `متصل بشبكة شحن أرامكس، نون، وأسطول يو سيند.`,
      timeEn: 'Active',
      timeAr: 'نشط',
      read: readNotifIds.includes(`welcome-${user.uid || user.id || 'usr'}`),
      type: 'system'
    });

    userOrders.slice(0, 10).forEach((order) => {
      const isCancelled = (order.status || '').toLowerCase().includes('cancel');
      const isDelivered = (order.status || '').toLowerCase().includes('deliver');
      const isInTransit = !isCancelled && ((order.status || '').toLowerCase().includes('transit') || (order.status || '').toLowerCase().includes('dispatch'));
      
      const notifId = `order-created-${order.id}`;
      generated.push({
        id: notifId,
        titleEn: `Order ${order.id} Created`,
        titleAr: `تم إنشاء الطلب ${order.id}`,
        descEn: `Shipment from ${order.fromDestination || order.originCity || 'Dubai'} to ${order.toDestination || order.destinationCity || order.receiverCity || 'UAE'} via ${order.carrier || 'Aramex'}.`,
        descAr: `تم تسجيل شحنة من ${order.fromDestination || order.originCity || 'دبي'} إلى ${order.toDestination || order.destinationCity || order.receiverCity || 'الإمارات'} عبر ${order.carrier || 'أرامكس'}.`,
        timeEn: order.date || 'Today',
        timeAr: order.date || 'اليوم',
        read: readNotifIds.includes(notifId),
        type: 'order'
      });

      if (isCancelled) {
        const cancelId = `order-cancel-${order.id}`;
        generated.push({
          id: cancelId,
          titleEn: `Order ${order.id} Cancelled`,
          titleAr: `تم إلغاء الطلب ${order.id}`,
          descEn: order.cancellationReason ? `Reason: ${order.cancellationReason}` : 'Shipment cancelled by system/admin.',
          descAr: order.cancellationReason ? `سبب الإلغاء: ${order.cancellationReason}` : 'تم إلغاء الشحنة وإيقاف التوصيل.',
          timeEn: order.cancelledAt ? new Date(order.cancelledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : (order.date || 'Cancelled'),
          timeAr: order.cancelledAt ? new Date(order.cancelledAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) : (order.date || 'ملغي'),
          read: readNotifIds.includes(cancelId),
          type: 'order'
        });
      } else if (isDelivered) {
        const delivId = `order-deliv-${order.id}`;
        generated.push({
          id: delivId,
          titleEn: `Shipment ${order.id} Delivered`,
          titleAr: `تم تسليم الشحنة ${order.id}`,
          descEn: `Package successfully delivered to destination recipient.`,
          descAr: `تم تسليم الطرد بنجاح للمستلم في الوجهة.`,
          timeEn: 'Delivered',
          timeAr: 'تم التسليم',
          read: readNotifIds.includes(delivId),
          type: 'courier'
        });
      } else if (isInTransit) {
        const transId = `order-trans-${order.id}`;
        generated.push({
          id: transId,
          titleEn: `Shipment ${order.id} Out for Delivery`,
          titleAr: `الشحنة ${order.id} قيد التوصيل`,
          descEn: `Driver/Courier is on route to recipient. Tracking active.`,
          descAr: `السائق/الناقل في طريقه للمستلم. التتبع نشط.`,
          timeEn: 'In Transit',
          timeAr: 'جاري التوصيل',
          read: readNotifIds.includes(transId),
          type: 'courier'
        });
      }
    });

    return generated.filter(n => !clearedNotifIds.includes(n.id));
  }, [user, activeRequests, allOrders, readNotifIds, clearedNotifIds]);

  const markAllNotifsAsRead = () => {
    setReadNotifIds(notifications.map(n => n.id));
  };

  const toggleNotifRead = (id: string) => {
    setReadNotifIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const clearAllNotifications = () => {
    setClearedNotifIds(notifications.map(n => n.id));
  };

  const unreadNotifsCount = notifications.filter(n => !n.read).length;


  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          const nextScrolled = y > 30;
          const nextBackToTop = y > 400;
          setIsScrolled(prev => (prev !== nextScrolled ? nextScrolled : prev));
          setShowBackToTop(prev => (prev !== nextBackToTop ? nextBackToTop : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logos = [
    { name: 'Genesis', url: 'https://genesis-logistics.com/wp-content/themes/genesis/images/logo.png' },
    { name: 'Kelsen', url: 'https://kelsen.com/wp-content/uploads/2019/06/Kelsen_logo.png' },
    { name: 'Polar Seafood', url: 'https://polarseafood.com/static/img/logo.svg' },
    { name: 'Beumer', url: 'https://www.beumergroup.com/wp-content/themes/beumergroup/assets/img/beumer-group-logo.svg' },
    { name: 'Pharmacosmos', url: 'https://www.pharmacosmos.com/media/1001/pharmacosmos-logo.svg' },
    { name: 'SGD', url: 'https://sportsgroupdenmark.com/wp-content/uploads/2021/04/SGD_logo.png' },
  ];

  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (lenisScrollTo) {
      lenisScrollTo(`#${id}`, { offset: -70, duration: 1.15 });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div 
      id="landing-root"
      className="min-h-screen bg-[#FAF9F6] text-[#1A1A1D] font-sans selection:bg-[#2563EB]/20 overflow-x-hidden relative flex flex-col w-full" 
      dir={isRTL ? "rtl" : "ltr"} 
      ref={targetRef}
    >
      {/* ── HEADER (FLOATING OBSIDIAN CAPSULE) ── */}
      <Header 
        onNavigate={onNavigate} 
        setLoginRole={setLoginRole} 
        setLoginModalOpen={setLoginModalOpen} 
        onOpenGuestOrder={() => setGuestModalOpen(true)}
        content={content} 
        handleScrollTo={handleScrollTo} 
      />
      
      {/* ── HERO & ORDER WIZARD CONTAINER ── */}
      <div className="w-full relative z-10 bg-transparent px-3 sm:px-6 md:px-10 lg:px-14 pt-20 sm:pt-24 pb-0 flex flex-col">
        {/* ── STUDIO HERO CARD WITH BACKGROUND VIDEO ── */}
        <section className="relative w-full rounded-[2rem] sm:rounded-[2.75rem] overflow-hidden border border-[#BFDBFE]/80 bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#DBEAFE] shadow-[0_24px_70px_rgba(29,78,216,0.08)] px-4 sm:px-8 md:px-14 pt-10 sm:pt-14 pb-8 sm:pb-12 order-1">
          {/* Background Video Layer */}
          <video
            src="/usend-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={heroTruck}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none select-none"
          />
          {/* Translucent Light Scrim for Crisp Readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/75 via-[#EFF6FF]/65 to-[#DBEAFE]/75 pointer-events-none" />
          {/* Subtle Ambient Studio Glows */}
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#93C5FD]/35 blur-[90px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#BFDBFE]/45 blur-[100px] pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
            {/* Top Announcement Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-zinc-200/80 shadow-xs text-[11px] font-semibold text-[#1A1A1D] mb-5 sm:mb-6">
              <span className="px-2 py-0.5 rounded-full bg-[#1D4ED8] text-white text-[9px] font-black uppercase tracking-wider">
                {tr('NEW', 'جديد', 'НОВОЕ')}
              </span>
              <span className="text-zinc-700 font-semibold">{content.heroBadge}</span>
            </div>

            {/* Rotating Headline & Copy (with compositor opacity/transform only) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={heroSlideIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="flex flex-col items-center"
              >
                <h1 className="text-3xl sm:text-5xl md:text-[3.75rem] font-extrabold text-[#1A1A1D] leading-[1.08] tracking-tight font-sans max-w-4xl">
                  {language === 'en' && heroSlideIdx === 0 ? (
                    <>
                      Deliver Speed. Deliver <br className="hidden sm:block" />
                      Simplicity. Deliver Success.
                    </>
                  ) : language === 'ar' ? (
                    heroSlides[heroSlideIdx].titleAr
                  ) : language === 'ru' ? (
                    (heroSlides[heroSlideIdx] as any).titleRu || heroSlides[heroSlideIdx].titleEn
                  ) : (
                    heroSlides[heroSlideIdx].titleEn
                  )}
                </h1>
                <p className="mt-4 sm:mt-5 text-zinc-600 font-medium text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
                  {language === 'ar'
                    ? heroSlides[heroSlideIdx].descAr
                    : language === 'ru'
                    ? (heroSlides[heroSlideIdx] as any).descRu || heroSlides[heroSlideIdx].descEn
                    : heroSlides[heroSlideIdx].descEn}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary & Secondary Action Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-7 sm:mt-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setGuestModalOpen(true)}
                className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 shadow-[0_12px_28px_rgba(29,78,216,0.28)] transition-colors cursor-pointer group"
              >
                <span>{tr('Ship Now', 'ابدأ طلبك الآن', 'Оформить доставку')}</span>
                <ArrowUpRight className="w-4 h-4 text-[#BFDBFE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const target = document.getElementById('solutions');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white/95 hover:bg-white text-[#1A1A1D] border border-zinc-200/90 px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <span>{tr('Shipping Rates Calculator', 'حاسبة أسعار الشحن', 'Калькулятор доставки')}</span>
                <ChevronDown className="w-4 h-4 text-[#1D4ED8]" />
              </motion.button>
            </div>

            {/* ── 3-COLUMN STUDIO HERO SHOWCASE (Tracking Card + Phone App Mockup + Live SLA Card) ── */}
            <div className="w-full max-w-5xl mx-auto mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-start">
              {/* Left Card: Live Shipment Route Preview */}
              <div className="hidden lg:flex lg:col-span-4 flex-col justify-between bg-white/95 backdrop-blur-sm border border-zinc-200/80 rounded-[1.8rem] p-5 shadow-[0_18px_45px_rgba(26,26,29,0.06)]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">
                      {tr('Booking ID', 'رقم الشحنة', 'Номер заказа')}
                    </span>
                    <span className="text-base font-extrabold text-[#1A1A1D] tracking-tight">REQ-2270</span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-extrabold uppercase">
                    <Check className="w-3 h-3" />
                    {tr('Delivered', 'تم التسليم', 'Доставлено')}
                  </span>
                </div>

                {/* 4-Node Warm Orange Dotted Progress Track */}
                <div className="my-5 flex items-center justify-between gap-1.5">
                  <div className="w-6 h-6 rounded-full bg-[#2563EB] text-[#1A1A1D] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 border-t-2 border-dotted border-[#2563EB]/70" />
                  <div className="w-6 h-6 rounded-full bg-[#2563EB] text-[#1A1A1D] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 border-t-2 border-dotted border-[#2563EB]/70" />
                  <div className="w-6 h-6 rounded-full bg-[#2563EB] text-[#1A1A1D] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 border-t-2 border-dotted border-[#2563EB]/70" />
                  <div className="w-6 h-6 rounded-full bg-[#1A1A1D] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-zinc-100">
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold text-zinc-500 block">{tr('From Dubai Hub', 'من دبي', 'Из Дубая')}</span>
                    <span className="text-xs font-bold text-[#1A1A1D] truncate block">{tr('Marina Gate, DXB', 'دبي مارينا', 'Дубай Марина')}</span>
                  </div>
                  <img
                    src={shipmentImg}
                    alt="Parcel preview"
                    className="w-12 h-12 rounded-xl object-cover border border-zinc-200/80 shrink-0"
                  />
                </div>
              </div>

              {/* Center iPhone Frame Preview (Mobile App Showcase) */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="w-full max-w-[290px] rounded-[2.4rem] bg-[#1A1A1D] p-2.5 shadow-[0_28px_65px_rgba(26,26,29,0.22)] border-4 border-[#2C2C32]">
                  {/* Dynamic Island Notch */}
                  <div className="w-20 h-4 bg-[#1A1A1D] rounded-full mx-auto -mt-0.5 mb-2 flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-zinc-800" />
                  </div>
                  <div className="bg-[#FAF9F6] rounded-[1.85rem] p-3.5 space-y-3">
                    {/* Mini App Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center">
                          <Truck className="w-3.5 h-3.5 text-[#1D4ED8]" />
                        </div>
                        <div className="leading-tight">
                          <span className="text-[9px] text-zinc-500 font-semibold block">{tr('Delivery Hub', 'مركز التوصيل', 'Центр доставки')}</span>
                          <span className="text-[11px] font-extrabold text-[#1A1A1D]">Dubai, UAE</span>
                        </div>
                      </div>
                      <a
                        href="/mobile/"
                        className="px-2.5 py-1 rounded-full bg-[#1A1A1D] text-white text-[9px] font-bold hover:bg-[#1D4ED8] transition-colors"
                      >
                        {tr('App ↗', 'التطبيق ↗', 'Прил. ↗')}
                      </a>
                    </div>

                    {/* Quick Studio Tiles */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setGuestModalOpen(true)}
                        className="bg-white rounded-2xl p-2.5 border border-zinc-200/80 text-start hover:border-[#2563EB] transition-all cursor-pointer group/tile overflow-hidden shadow-2xs hover:shadow-xs"
                      >
                        <div className="relative w-full h-12 rounded-xl overflow-hidden mb-1.5 bg-zinc-950 border border-zinc-200/70">
                          <video
                            src="/usend-hero.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            poster={heroTruck}
                            className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-500 group-hover/tile:scale-105"
                          />
                          <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-[8px] font-bold text-white uppercase tracking-wider flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
                            Live
                          </span>
                        </div>
                        <span className="text-[10px] font-extrabold text-[#1A1A1D] block">{tr('New Delivery', 'شحنة جديدة', 'Отправить')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const target = document.getElementById('pricing-calculator') || document.getElementById('solutions');
                          target?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="bg-white rounded-2xl p-2.5 border border-zinc-200/80 text-start hover:border-[#2563EB] transition-all cursor-pointer group/tile overflow-hidden shadow-2xs hover:shadow-xs"
                      >
                        <div className="relative w-full h-12 rounded-xl overflow-hidden mb-1.5 bg-zinc-100 border border-zinc-200/70">
                          <img 
                            src={ctaCargoShip} 
                            alt="Instant Rate" 
                            className="w-full h-full object-cover select-none transition-transform duration-500 group-hover/tile:scale-105" 
                          />
                        </div>
                        <span className="text-[10px] font-extrabold text-[#1A1A1D] block">{tr('Instant Rate', 'احسب السعر', 'Тарифы')}</span>
                      </button>
                    </div>

                    {/* Active Corridor Strip */}
                    <div className="bg-white rounded-2xl p-2.5 border border-zinc-200/80 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[9px] text-zinc-500 font-semibold block">{tr('Unified Courier Sync', 'مزامنة مباشرة', 'Синхронизация')}</span>
                        <span className="text-[11px] font-extrabold text-[#1A1A1D] truncate block">Aramex • Noon • USend</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[9px] font-extrabold shrink-0">
                        {tr('Live', 'مباشر', 'Онлайн')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Card: Shipment Performance & Partner Proof */}
              <div className="hidden lg:flex lg:col-span-4 flex-col justify-between bg-white/95 backdrop-blur-sm border border-zinc-200/80 rounded-[1.8rem] p-5 shadow-[0_18px_45px_rgba(26,26,29,0.06)]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#1A1A1D]">
                    <Shield className="w-4 h-4 text-[#1D4ED8]" />
                    {tr('Shipment Performance', 'أداء التوصيل', 'Надежность доставки')}
                  </span>
                  <span className="text-[10px] font-bold text-zinc-500">UAE SLA</span>
                </div>

                <div className="my-4 space-y-1.5">
                  <div className="text-2xl font-black text-[#1A1A1D] tracking-tight">98.5% On-Time</div>
                  <p className="text-xs text-zinc-600 font-medium leading-relaxed">
                    {tr(
                      'Direct courier dispatch connecting Dubai, Abu Dhabi, Sharjah & all 7 Emirates.',
                      'توصيل موثوق يربط دبي وأبوظبي والشارقة وكافة إمارات الدولة.',
                      'Прямая доставка во все 7 эмиратов с онлайн-отслеживанием.'
                    )}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-zinc-100">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-[#1A1A1D] text-white text-[10px] font-extrabold">Aramex</span>
                    <span className="px-2.5 py-1 rounded-full bg-[#FEEE00] text-[#1A1A1D] text-[10px] font-extrabold">noon RoD</span>
                  </div>
                  <span className="text-[11px] font-black text-[#1D4ED8]">15K+ Merchants</span>
                </div>
              </div>
            </div>

            {/* Hero Slide Dots + Pause Control (WCAG / Motion compliance) */}
            <div className="flex items-center justify-center gap-2.5 mt-7">
              <div className="flex items-center gap-1.5">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setHeroSlideIdx(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === heroSlideIdx ? 'w-8 bg-[#1A1A1D]' : 'w-2 bg-zinc-400/50 hover:bg-zinc-600'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setHeroPaused((p) => !p)}
                className="w-7 h-7 rounded-full bg-white/90 hover:bg-white border border-zinc-200/90 text-[#1A1A1D] flex items-center justify-center shadow-2xs cursor-pointer transition-colors"
                aria-label={heroPaused ? 'Play hero slides' : 'Pause hero slides'}
                title={heroPaused ? tr('Resume', 'تشغيل', 'Продолжить') : tr('Pause', 'إيقاف مؤقت', 'Пауза')}
              >
                {heroPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              </button>
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="w-full py-10 md:py-14 bg-[#FAF9F6] flex flex-col items-center justify-center relative select-none overflow-hidden border-b border-zinc-200/70 z-10 order-2">
          <div className="flex items-center justify-center gap-3 mb-7 px-4">
            <p className="text-zinc-600 font-bold text-sm sm:text-base tracking-wide text-center">
              {tr('Partners of world leading shipping companies', 'شركاء الشركات العالمية الرائدة', 'Партнеры ведущих мировых перевозчиков')}
            </p>
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              className="w-7 h-7 rounded-full bg-white hover:bg-zinc-100 border border-zinc-200 text-[#1A1A1D] flex items-center justify-center shadow-2xs cursor-pointer shrink-0 transition-colors"
              aria-label={marqueePaused ? 'Resume partner carousel' : 'Pause partner carousel'}
              title={marqueePaused ? 'Resume' : 'Pause'}
            >
              {marqueePaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            </button>
          </div>

          <div className="relative w-full overflow-hidden flex whitespace-nowrap group py-1" dir="ltr">
            <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#FAF9F6] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#FAF9F6] to-transparent z-10 pointer-events-none" />

            <div
              className={`flex items-center gap-8 ${isRTL ? 'animate-marquee-rtl' : 'animate-marquee'} motion-reduce:animate-none whitespace-nowrap py-3 pr-8 group-hover:[animation-play-state:paused]`}
              style={marqueePaused ? { animationPlayState: 'paused' } : undefined}
            >
              {[
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0">
                      <span className="text-[#E31B23] font-black text-2xl sm:text-3xl tracking-tighter italic">aramex</span>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0">
                      <div className="bg-[#feee00] text-black font-black text-xl sm:text-2xl px-4 py-1.5 rounded-xl tracking-tighter shadow-2xs">
                        noon
                      </div>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0">
                      <div className="bg-[#ffcc00] text-[#d00000] font-black italic text-xl sm:text-2xl px-4 py-1.5 rounded-xl tracking-tight shadow-2xs">
                        DHL
                      </div>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0 text-2xl sm:text-3xl">
                      <span className="text-[#4D148C] font-black tracking-tight">Fed</span>
                      <span className="text-[#FF6600] font-black tracking-tight -ml-1">Ex</span>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0 text-xl sm:text-2xl">
                      <span className="text-[#1A1A1D] font-black tracking-tight">{isRTL ? 'يو سند' : 'USend'}</span>
                      <span className="text-[#1D4ED8] font-black tracking-tight -ml-1">{isRTL ? 'فليت' : 'Fleet'}</span>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex flex-col font-sans select-none shrink-0 relative pt-1">
                      <span className="text-[#1A1A1D] font-black text-xl sm:text-2xl tracking-tight leading-none">amazon</span>
                      <div className="w-16 h-1.5 bg-[#2563EB] rounded-full -mt-0.5 ml-1 self-start"></div>
                    </div>
                  )
                }
              ].concat([
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0">
                      <span className="text-[#E31B23] font-black text-2xl sm:text-3xl tracking-tighter italic">aramex</span>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0">
                      <div className="bg-[#feee00] text-black font-black text-xl sm:text-2xl px-4 py-1.5 rounded-xl tracking-tighter shadow-2xs">
                        noon
                      </div>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0">
                      <div className="bg-[#ffcc00] text-[#d00000] font-black italic text-xl sm:text-2xl px-4 py-1.5 rounded-xl tracking-tight shadow-2xs">
                        DHL
                      </div>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0 text-2xl sm:text-3xl">
                      <span className="text-[#4D148C] font-black tracking-tight">Fed</span>
                      <span className="text-[#FF6600] font-black tracking-tight -ml-1">Ex</span>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0 text-xl sm:text-2xl">
                      <span className="text-[#1A1A1D] font-black tracking-tight">{isRTL ? 'يو سند' : 'USend'}</span>
                      <span className="text-[#1D4ED8] font-black tracking-tight -ml-1">{isRTL ? 'فليت' : 'Fleet'}</span>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex flex-col font-sans select-none shrink-0 relative pt-1">
                      <span className="text-[#1A1A1D] font-black text-xl sm:text-2xl tracking-tight leading-none">amazon</span>
                      <div className="w-16 h-1.5 bg-[#2563EB] rounded-full -mt-0.5 ml-1 self-start"></div>
                    </div>
                  )
                }
              ]).concat([
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0">
                      <span className="text-[#E31B23] font-black text-2xl sm:text-3xl tracking-tighter italic">aramex</span>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0">
                      <div className="bg-[#feee00] text-black font-black text-xl sm:text-2xl px-4 py-1.5 rounded-xl tracking-tighter shadow-2xs">
                        noon
                      </div>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0">
                      <div className="bg-[#ffcc00] text-[#d00000] font-black italic text-xl sm:text-2xl px-4 py-1.5 rounded-xl tracking-tight shadow-2xs">
                        DHL
                      </div>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0 text-2xl sm:text-3xl">
                      <span className="text-[#4D148C] font-black tracking-tight">Fed</span>
                      <span className="text-[#FF6600] font-black tracking-tight -ml-1">Ex</span>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex items-center gap-1.5 font-sans select-none shrink-0 text-xl sm:text-2xl">
                      <span className="text-[#1A1A1D] font-black tracking-tight">{isRTL ? 'يو سند' : 'USend'}</span>
                      <span className="text-[#1D4ED8] font-black tracking-tight -ml-1">{isRTL ? 'فليت' : 'Fleet'}</span>
                    </div>
                  )
                },
                {
                  logo: (
                    <div className="flex flex-col font-sans select-none shrink-0 relative pt-1">
                      <span className="text-[#1A1A1D] font-black text-xl sm:text-2xl tracking-tight leading-none">amazon</span>
                      <div className="w-16 h-1.5 bg-[#2563EB] rounded-full -mt-0.5 ml-1 self-start"></div>
                    </div>
                  )
                }
              ]).map((logoItem, idx) => (
                <div 
                  key={idx} 
                  className="select-none shrink-0 rounded-2xl bg-white border border-zinc-200/80 hover:border-[#2563EB]/50 shadow-2xs hover:shadow-md transition-transform duration-300 hover:-translate-y-0.5 cursor-pointer px-8 sm:px-10 py-4 sm:py-5 flex items-center justify-center"
                >
                  {logoItem.logo}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guest Order Wizard Styled for Studio Theme */}
        <div className="w-full bg-[#FAF9F6] pt-14 pb-16 sm:py-20 px-1 sm:px-4 md:px-6 relative z-20 border-b border-zinc-200/70 order-3" id="order-wizard">
          {/* Warm Studio Peach Halo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] bg-[#DBEAFE]/65 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="max-w-5xl mx-auto flex flex-col items-center relative z-10">
            
            {/* Header Block */}
            <div className="text-center space-y-3.5 max-w-2xl mb-10 sm:mb-12">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[11px] font-black uppercase tracking-widest">
                <Zap className="w-3.5 h-3.5 text-[#2563EB]" />
                {tr('Instant Checkout Flow', 'شحن فوري بدون حساب', 'Быстрое оформление без регистрации')}
              </span>
              <h2 className="text-3xl md:text-[2.6rem] font-extrabold tracking-tight text-[#1A1A1D] leading-tight">
                {tr('Fast Guest Send', 'شحن فوري وسهل للجميع', 'Быстрая отправка для гостей')}
              </h2>
              <p className="text-sm font-medium text-zinc-600 max-w-md mx-auto leading-relaxed">
                {tr('Dispatch single parcels instantly without creating an account. Compare rates, set COD parameters, and pay in one step.', 'أرسل شحناتك فوراً وبدون الحاجة لتسجيل حساب. احسب السعر والوقت وابدأ فوراً.', 'Отправляйте посылки мгновенно без создания аккаунта. Сравнивайте тарифы, настраивайте наложенный платеж и оплачивайте в один шаг.')}
              </p>
            </div>
            
            {/* Clean Studio Card Container for OrderWizard */}
            <div className="w-full bg-white border border-zinc-200/85 rounded-[2.2rem] shadow-[0_24px_60px_rgba(26,26,29,0.06)] overflow-hidden relative">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#1A1A1D] via-[#2563EB] to-[#FEF08A]" />
              <div className="p-4 sm:p-6 md:p-10">
                <React.Suspense fallback={
                  <div className="w-full py-16 flex flex-col items-center justify-center space-y-4">
                    <Loader2 className="w-8 h-8 animate-spin text-[#2563EB]" />
                    <span className="text-xs font-bold text-zinc-600">{tr('Loading Shipping Gateway...', 'جاري تحميل بوابة الشحن...', 'Загрузка шлюза доставки...')}</span>
                  </div>
                }>
                  <OrderWizard 
                    onNavigate={onNavigate} 
                    isGuest={true} 
                    onRequestLogin={(email, orderId) => { 
                      setLoginInitialEmail(email || '');
                      setLoginTrackingNotice(orderId || null);
                      setLoginRole('user'); 
                      setLoginModalOpen(true); 
                    }} 
                  />
                </React.Suspense>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TIMELINE SECTION - Studio Metrics Strip */}
      <section className="w-full bg-[#FAF9F6] py-14 sm:py-16 px-4 md:px-8 border-b border-zinc-200/70 relative z-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] font-black uppercase text-[#1D4ED8] tracking-[0.2em] text-center mb-10 sm:mb-12">
            {tr('TAILORED SOLUTIONS FOR YOUR BUSINESS REQUIREMENTS', 'حلول مخصصة لمتطلبات عملك', 'ИНДИВИДУАЛЬНЫЕ РЕШЕНИЯ ДЛЯ ВАШЕГО БИЗНЕСА')}
          </p>
          
          {/* Horizontal Timeline */}
          <div className="relative max-w-5xl mx-auto">
            {/* Horizontal dotted connecting track */}
            <div className="hidden md:block absolute top-[18px] left-[12%] right-[12%] border-t-2 border-dotted border-[#2563EB]/60 z-0"></div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 relative z-10">
              {/* Node 1 */}
              <div className="flex flex-col items-center text-center space-y-3 bg-white/80 md:bg-transparent p-4 md:p-0 rounded-2xl border border-zinc-200/70 md:border-none">
                <div className="w-9 h-9 rounded-full bg-white border-2 border-[#2563EB] shadow-xs flex items-center justify-center z-10">
                  <span className="w-2.5 h-2.5 bg-[#1A1A1D] rounded-full"></span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-black text-[#1A1A1D] tracking-tight">30k+</h3>
                  <p className="text-[11px] font-extrabold text-zinc-700 uppercase tracking-wider">Shipments / year</p>
                  <p className="text-[11px] text-zinc-600 font-medium">Across all modes</p>
                </div>
              </div>

              {/* Node 2 */}
              <div className="flex flex-col items-center text-center space-y-3 bg-white/80 md:bg-transparent p-4 md:p-0 rounded-2xl border border-zinc-200/70 md:border-none">
                <div className="w-9 h-9 rounded-full bg-white border-2 border-[#2563EB] shadow-xs flex items-center justify-center z-10">
                  <span className="w-2.5 h-2.5 bg-[#1A1A1D] rounded-full"></span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-black text-[#1A1A1D] tracking-tight">2.9k</h3>
                  <p className="text-[11px] font-extrabold text-zinc-700 uppercase tracking-wider">Active partners</p>
                  <p className="text-[11px] text-zinc-600 font-medium">Carrier network</p>
                </div>
              </div>

              {/* Node 3 */}
              <div className="flex flex-col items-center text-center space-y-3 bg-white/80 md:bg-transparent p-4 md:p-0 rounded-2xl border border-zinc-200/70 md:border-none">
                <div className="w-9 h-9 rounded-full bg-white border-2 border-[#2563EB] shadow-xs flex items-center justify-center z-10">
                  <span className="w-2.5 h-2.5 bg-[#1A1A1D] rounded-full"></span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-black text-[#1A1A1D] tracking-tight">1,245</h3>
                  <p className="text-[11px] font-extrabold text-zinc-700 uppercase tracking-wider">Shipments / year</p>
                  <p className="text-[11px] text-zinc-600 font-medium">Road, sea & air</p>
                </div>
              </div>

              {/* Node 4 */}
              <div className="flex flex-col items-center text-center space-y-3 bg-white/80 md:bg-transparent p-4 md:p-0 rounded-2xl border border-zinc-200/70 md:border-none">
                <div className="w-9 h-9 rounded-full bg-white border-2 border-[#2563EB] shadow-xs flex items-center justify-center z-10">
                  <span className="w-2.5 h-2.5 bg-[#1A1A1D] rounded-full"></span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-black text-[#1A1A1D] tracking-tight">5,875</h3>
                  <p className="text-[11px] font-extrabold text-zinc-700 uppercase tracking-wider">Shipments / year</p>
                  <p className="text-[11px] text-zinc-600 font-medium">Globally served</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* END-TO-END LOGISTICS SOLUTIONS SECTION - Studio Bento Grid */}
      <section id="services" className="w-full bg-[#FAF9F6] py-20 sm:py-24 px-4 md:px-8 border-b border-zinc-200/70 relative z-10">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 text-start">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-black uppercase tracking-widest">
                {content.servicesBadge}
              </span>
              <h2 className="text-3xl md:text-[2.6rem] font-extrabold text-[#1A1A1D] tracking-tight leading-tight font-sans">
                {tr('Powerful Features to Simplify Delivery', 'خدمات النقل والخدمات اللوجستية المتكاملة', 'КОМПЛЕКСНЫЕ ЛОГИСТИЧЕСКИЕ РЕШЕНИЯ')}
              </h2>
            </div>
            <div className="flex shrink-0">
              <button 
                onClick={() => document.getElementById('order-wizard')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 bg-[#1A1A1D] hover:bg-[#2A2A2E] text-white rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-md cursor-pointer"
              >
                <span>{tr('All Services', 'جميع الخدمات', 'Все услуги')}</span>
                <ArrowRight className={`w-3.5 h-3.5 text-[#93C5FD] ${isRTL ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-7 pt-2">
            
            {/* Card 1: Inter-Emirate Delivery (Featured Coral-to-Obsidian Border Accent) */}
            <TiltCard 
              maxTilt={6}
              scale={1.02}
              spotlightColor="rgba(37, 99, 235, 0.14)"
              onClick={() => document.getElementById('order-wizard')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative p-[2px] rounded-[1.4rem] sm:rounded-[2.1rem] bg-gradient-to-br from-[#2563EB] via-[#93C5FD] to-[#1A1A1D] shadow-sm hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
            >
              <div className="relative bg-gradient-to-br from-[#F8FAFF] via-white to-[#FEF9C3]/35 rounded-[1.3rem] sm:rounded-[2rem] p-3.5 sm:p-6 md:p-8 flex flex-col justify-between min-h-[225px] sm:min-h-[275px] md:h-[300px] overflow-hidden text-start">
                <div className="relative z-10 flex items-center justify-between gap-1.5">
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] group-hover:bg-[#1A1A1D] group-hover:text-white border border-[#BFDBFE] flex items-center justify-center shrink-0 transition-colors duration-300 shadow-2xs">
                    <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="flex flex-wrap items-center gap-1 sm:gap-2 justify-end">
                    <span className="px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#1A1A1D] text-white text-[9px] sm:text-[10px] font-black uppercase tracking-wider">
                      {tr('Popular', 'الأكثر طلباً', 'Популярно')}
                    </span>
                    <span className="hidden sm:inline-block px-3.5 py-1 rounded-full bg-white border border-zinc-200/80 text-[#1A1A1D] text-[10px] font-bold uppercase tracking-wider">
                      {tr('UAE Domestic', 'داخل الإمارات', 'По всей ОАЭ')}
                    </span>
                  </div>
                </div>
                
                <div className="relative z-10 space-y-1 sm:space-y-2 mt-2 sm:mt-4">
                  <h3 className="text-xs sm:text-lg md:text-xl font-extrabold text-[#1A1A1D] line-clamp-2">
                    {tr('Inter-Emirate Delivery', 'التوصيل بين الإمارات', 'Доставка между эмиратами')}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-zinc-600 font-medium leading-tight sm:leading-relaxed line-clamp-2 sm:line-clamp-3 md:line-clamp-none">
                    {isRTL 
                      ? 'شحن بري سريع وآمن يربط بين جميع الإمارات السبع. نوفر خدمة النقل من الباب إلى الباب بين دبي، أبوظبي، والشارقة وباقي المدن.' 
                      : 'Fast, secure door-to-door freight distribution connecting all 7 Emirates with scheduled daily dispatches.'}
                  </p>
                </div>
                
                <div className="relative z-10 pt-2 sm:pt-4">
                  <button className="px-3 sm:px-4.5 py-1.5 sm:py-2 bg-[#1A1A1D] text-white hover:bg-[#2A2A2E] rounded-full font-bold text-[9px] sm:text-[10px] uppercase tracking-wider flex items-center gap-1 sm:gap-1.5 transition-transform cursor-pointer">
                    <span>{tr('Ship Now', 'احجز الآن', 'Отправить сейчас')}</span>
                    <ArrowRight className={`w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#93C5FD] transition-transform duration-300 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                  </button>
                </div>
              </div>
            </TiltCard>

            {/* Card 2: Same-Day Local Express */}
            <TiltCard 
              maxTilt={6}
              scale={1.02}
              spotlightColor="rgba(37, 99, 235, 0.1)"
              onClick={() => document.getElementById('order-wizard')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-white border border-zinc-200/85 hover:border-[#2563EB]/60 rounded-[1.4rem] sm:rounded-[2rem] p-3.5 sm:p-6 md:p-8 flex flex-col justify-between min-h-[225px] sm:min-h-[275px] md:h-[300px] shadow-2xs sm:shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden text-start cursor-pointer"
            >
              <div className="relative z-10 flex items-center justify-between gap-1.5">
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] group-hover:bg-[#1A1A1D] group-hover:text-white border border-[#BFDBFE] flex items-center justify-center shrink-0 transition-colors duration-300 shadow-2xs">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#FAF9F6] border border-zinc-200/80 text-zinc-700 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                  {tr('Same-Day', 'فوري', 'В тот же день')}
                </span>
              </div>
              
              <div className="relative z-10 space-y-1 sm:space-y-2 mt-2 sm:mt-4">
                <h3 className="text-xs sm:text-lg md:text-xl font-extrabold text-[#1A1A1D] line-clamp-2">
                  {tr('Same-Day Express', 'توصيل محلي سريع', 'Экспресс-доставка день в день')}
                </h3>
                <p className="text-[10px] sm:text-xs text-zinc-600 font-medium leading-tight sm:leading-relaxed line-clamp-2 sm:line-clamp-3 md:line-clamp-none">
                  {isRTL 
                    ? 'خدمة توصيل سريعة من الباب إلى الباب للمستندات والطرود العاجلة داخل دبي وأبوظبي والشارقة خلال ساعات.' 
                    : 'On-demand point-to-point courier routes operating within UAE city limits for time-sensitive packages.'}
                </p>
              </div>
              
              <div className="relative z-10 pt-2 sm:pt-4">
                <button className="px-3 sm:px-4.5 py-1.5 sm:py-2 border border-zinc-200 group-hover:border-[#1A1A1D] text-[#1A1A1D] group-hover:text-white group-hover:bg-[#1A1A1D] rounded-full font-bold text-[9px] sm:text-[10px] uppercase tracking-wider flex items-center gap-1 sm:gap-1.5 transition-colors bg-white cursor-pointer">
                  <span>{tr('Book Express', 'طلب سريع', 'Заказать экспресс')}</span>
                  <ArrowRight className={`w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform duration-300 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </button>
              </div>
            </TiltCard>

            {/* Card 3: Merchant E-commerce Logistics */}
            <TiltCard 
              maxTilt={6}
              scale={1.02}
              spotlightColor="rgba(37, 99, 235, 0.1)"
              onClick={() => document.getElementById('order-wizard')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-white border border-zinc-200/85 hover:border-[#2563EB]/60 rounded-[1.4rem] sm:rounded-[2rem] p-3.5 sm:p-6 md:p-8 flex flex-col justify-between min-h-[225px] sm:min-h-[275px] md:h-[300px] shadow-2xs sm:shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden text-start cursor-pointer"
            >
              <div className="relative z-10 flex items-center justify-between gap-1.5">
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] group-hover:bg-[#1A1A1D] group-hover:text-white border border-[#BFDBFE] flex items-center justify-center shrink-0 transition-colors duration-300 shadow-2xs">
                  <Building className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#FAF9F6] border border-zinc-200/80 text-zinc-700 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                  {tr('B2B Logistics', 'أعمال', 'B2B Логистика')}
                </span>
              </div>
              
              <div className="relative z-10 space-y-1 sm:space-y-2 mt-2 sm:mt-4">
                <h3 className="text-xs sm:text-lg md:text-xl font-extrabold text-[#1A1A1D] line-clamp-2">
                  {tr('Merchant Logistics', 'خدمات التجار الإلكترونية', 'Логистика для мерчантов')}
                </h3>
                <p className="text-[10px] sm:text-xs text-zinc-600 font-medium leading-tight sm:leading-relaxed line-clamp-2 sm:line-clamp-3 md:line-clamp-none">
                  {isRTL 
                    ? 'حلول شحن مخصصة لشركات التجارة الإلكترونية، تشمل تحصيل مبالغ الدفع عند الاستلام (COD) وإدارة المرتجعات.' 
                    : 'Tailored merchant portals, automated API webhooks, bulk shipping channels, and comprehensive COD remittance.'}
                </p>
              </div>
              
              <div className="relative z-10 pt-2 sm:pt-4">
                <button className="px-3 sm:px-4.5 py-1.5 sm:py-2 border border-zinc-200 group-hover:border-[#1A1A1D] text-[#1A1A1D] group-hover:text-white group-hover:bg-[#1A1A1D] rounded-full font-bold text-[9px] sm:text-[10px] uppercase tracking-wider flex items-center gap-1 sm:gap-1.5 transition-colors bg-white cursor-pointer">
                  <span>{tr('Merchant Portal', 'بوابة التجار', 'Портал мерчанта')}</span>
                  <ArrowRight className={`w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform duration-300 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </button>
              </div>
            </TiltCard>

            {/* Card 4: Noon Rider-on-Demand (RoD) */}
            <TiltCard 
              maxTilt={6}
              scale={1.02}
              spotlightColor="rgba(37, 99, 235, 0.1)"
              onClick={() => document.getElementById('order-wizard')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-white border border-zinc-200/85 hover:border-[#2563EB]/60 rounded-[1.4rem] sm:rounded-[2rem] p-3.5 sm:p-6 md:p-8 flex flex-col justify-between min-h-[225px] sm:min-h-[275px] md:h-[300px] shadow-2xs sm:shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden text-start cursor-pointer"
            >
              <div className="relative z-10 flex items-center justify-between gap-1.5">
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] group-hover:bg-[#1A1A1D] group-hover:text-white border border-[#BFDBFE] flex items-center justify-center shrink-0 transition-colors duration-300 shadow-2xs">
                  <Globe2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#FEF9C3] border border-amber-200 text-[#1A1A1D] text-[9px] sm:text-[10px] font-black uppercase tracking-wider">
                  {tr('Noon RoD', 'نون RoD', 'Noon RoD')}
                </span>
              </div>
              
              <div className="relative z-10 space-y-1 sm:space-y-2 mt-2 sm:mt-4">
                <h3 className="text-xs sm:text-lg md:text-xl font-extrabold text-[#1A1A1D] line-clamp-2">
                  {tr('Noon Delivery', 'توصيل نون السريع', 'Курьерская служба Noon')}
                </h3>
                <p className="text-[10px] sm:text-xs text-zinc-600 font-medium leading-tight sm:leading-relaxed line-clamp-2 sm:line-clamp-3 md:line-clamp-none">
                  {isRTL 
                    ? 'ربط مباشر مع شبكة نون للتوصيل الفوري (Noon Rider on Demand) لإسناد وتوصيل طلباتك بسرعة فائقة.' 
                    : 'Direct integration with Noon Rider on Demand (RoD) logistics network for rapid parcel dispatch.'}
                </p>
              </div>
              
              <div className="relative z-10 pt-2 sm:pt-4">
                <button className="px-3 sm:px-4.5 py-1.5 sm:py-2 border border-zinc-200 group-hover:border-[#1A1A1D] text-[#1A1A1D] group-hover:text-white group-hover:bg-[#1A1A1D] rounded-full font-bold text-[9px] sm:text-[10px] uppercase tracking-wider flex items-center gap-1 sm:gap-1.5 transition-colors bg-white cursor-pointer">
                  <span>{tr('Book Noon', 'إسناد نون', 'Заказать через Noon')}</span>
                  <ArrowRight className={`w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform duration-300 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </button>
              </div>
            </TiltCard>
          </div>

          {/* "Everything You Need in One App" — Dual Obsidian + Light Studio Ecosystem Showcase */}
          <div className="pt-8 space-y-6">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-black uppercase tracking-widest">
                {content.portalsBadge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1D] tracking-tight">
                {tr('Everything You Need in One App', content.portalsTitle, content.portalsTitle)}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 font-medium">
                {content.portalsDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Obsidian Dark Portal Card */}
              <div className="rounded-[2rem] bg-[#1A1A1D] text-white p-6 sm:p-8 border border-white/10 shadow-[0_20px_50px_rgba(26,26,29,0.16)] flex flex-col justify-between text-start space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/10 text-[#93C5FD] text-[10px] font-black uppercase tracking-wider">
                      {tr('Tracking & Merchant Hub', 'بوابة التاجر والتتبع', 'Аналитика и трекинг')}
                    </span>
                    <Building className="w-5 h-5 text-[#2563EB]" />
                  </div>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-white">{content.portalBusinessTitle}</h4>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{content.portalBusinessDesc}</p>
                </div>

                {/* Mini Dark Live Telemetry Block */}
                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-200">{tr('Unified COD & Waybill Sync', 'مزامنة التحصيل والبوليصة', 'Синхронизация заказов')}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#1D4ED8] text-white text-[10px] font-bold">
                      {tr('Transit', 'قيد التوصيل', 'В пути')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-300">
                    <span>Dubai Hub</span>
                    <span className="flex-1 border-t border-dotted border-[#2563EB]" />
                    <span>Abu Dhabi • T+1 COD</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => { setLoginRole('merchant'); setLoginModalOpen(true); }}
                    className="px-5 py-2.5 rounded-full bg-white hover:bg-[#EFF6FF] text-[#1A1A1D] text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <span>{content.portalBusinessBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#1D4ED8] rtl:-scale-x-100" />
                  </button>
                </div>
              </div>

              {/* Warm Studio Light Card */}
              <div className="rounded-[2rem] bg-gradient-to-br from-[#F8FAFF] via-white to-[#FEF9C3]/40 text-[#1A1A1D] p-6 sm:p-8 border border-zinc-200/85 shadow-sm flex flex-col justify-between text-start space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-black uppercase tracking-wider">
                      {tr('Customer & Mobile App', 'تطبيق وبوابة العملاء', 'Приложение и портал')}
                    </span>
                    <Smartphone className="w-5 h-5 text-[#1D4ED8]" />
                  </div>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-[#1A1A1D]">{content.portalPersonalTitle}</h4>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{content.portalPersonalDesc}</p>
                </div>

                {/* Mini Light Shipment Preview */}
                <div className="rounded-2xl bg-white border border-zinc-200/80 p-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-zinc-500 block">{tr('Live Order Mirror', 'متابعة فورية', 'Статус в реальном времени')}</span>
                    <span className="text-xs font-extrabold text-[#1A1A1D]">Aramex • Noon RoD • USend</span>
                  </div>
                  <img src={shipmentImg} alt="Shipment Box" className="w-11 h-11 rounded-xl object-cover border border-zinc-200" />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => { setLoginRole('user'); setLoginModalOpen(true); }}
                    className="px-5 py-2.5 rounded-full bg-[#1A1A1D] hover:bg-[#2A2A2E] text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <span>{content.portalPersonalBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#93C5FD] rtl:-scale-x-100" />
                  </button>
                  <a
                    href="/mobile/"
                    className="px-5 py-2.5 rounded-full bg-white hover:bg-[#EFF6FF] text-[#1A1A1D] border border-zinc-200 text-xs font-extrabold flex items-center gap-2 transition-colors"
                  >
                    <span>{tr('Open Mobile App', 'تطبيق الجوال', 'Мобильное приложение')}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="w-full bg-[#FAF9F6] pt-16 pb-8 px-4 md:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-[2.25rem] overflow-hidden relative min-h-[320px] bg-[#1A1A1D] shadow-lg flex items-end cursor-pointer" onClick={() => document.getElementById('order-wizard')?.scrollIntoView({ behavior: 'smooth' })}>
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-25 hover:opacity-35 transition-opacity duration-500"
              style={{ backgroundImage: `url(${ctaCargoShip})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1D] via-[#1A1A1D]/75 to-transparent pointer-events-none"></div>
            <div className="relative z-10 p-8 sm:p-10 md:p-14 w-full text-start">
              <span className="inline-block px-3 py-1 rounded-full bg-[#1D4ED8] text-white text-[10px] font-black uppercase tracking-wider mb-3">
                {tr('Instant Dispatch', 'شحن فوري', 'Мгновенная отправка')}
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans leading-tight mb-3">
                {tr('Ready to dispatch your shipment?', 'جاهز لشحن طردك الآن؟', 'Готовы отправить посылку?')}
              </h2>
              <p className="text-zinc-200 text-sm font-medium tracking-wide mb-7 max-w-2xl">
                {isRTL ? 'احسب الأسعار فوراً واحصل على بوليسة الشحن عبر أسطولنا أو شركائنا المعينين.' : 'Calculate live courier rates and generate instant waybills with Aramex, Noon, or USend local drivers.'}
              </p>
              
              <button 
                type="button"
                className="px-7 py-3.5 bg-white hover:bg-[#EFF6FF] text-[#1A1A1D] rounded-full font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-xl cursor-pointer"
              >
                <span>{tr('Calculate Courier Rate', 'احسب سعر الشحنة', 'Рассчитать тариф курьера')}</span>
                <ArrowRight className={`w-4 h-4 text-[#1D4ED8] ${isRTL ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* KEY BENEFITS / TAILORED SOLUTIONS BLOCK */}
      <section id="about" className="w-full py-16 sm:py-20 bg-[#FAF9F6] px-4 md:px-8 relative z-10">
        <div className="max-w-7xl mx-auto bg-white border border-zinc-200/85 rounded-[2.5rem] p-6 sm:p-8 md:p-14 shadow-[0_20px_50px_rgba(26,26,29,0.04)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: text content */}
            <div className="lg:col-span-6 text-start space-y-7">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[11px] font-black uppercase text-[#1D4ED8] tracking-wider">
                {content.aboutUsCaption}
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-extrabold text-[#1A1A1D] tracking-tight leading-tight font-sans">
                {tr('Key Benefits for Smarter Deliveries', 'حلول شحن مخصصة لمتطلبات تجارتك', 'Индивидуальные решения для вашего бизнеса')}
              </h2>
              <p className="text-zinc-600 font-medium leading-relaxed text-sm md:text-base">
                {content.aboutDesc}
              </p>

              {/* 2x2 Feature Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="flex gap-3.5 p-3.5 rounded-2xl bg-[#FAF9F6] border border-zinc-200/70">
                  <div className="w-10 h-10 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1A1A1D]">Real-Time Tracking</h4>
                    <p className="text-xs text-zinc-600 mt-0.5 leading-relaxed">Direct live driver maps and digital status logs.</p>
                  </div>
                </div>

                <div className="flex gap-3.5 p-3.5 rounded-2xl bg-[#FAF9F6] border border-zinc-200/70">
                  <div className="w-10 h-10 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1A1A1D]">Insured & Certified</h4>
                    <p className="text-xs text-zinc-600 mt-0.5 leading-relaxed">100% safe domestic UAE carrier warranty coverage.</p>
                  </div>
                </div>

                <div className="flex gap-3.5 p-3.5 rounded-2xl bg-[#FAF9F6] border border-zinc-200/70">
                  <div className="w-10 h-10 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                    <Globe2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1A1A1D]">All UAE Emirates</h4>
                    <p className="text-xs text-zinc-600 mt-0.5 leading-relaxed">Complete logistics coverage in Dubai, Abu Dhabi, Sharjah.</p>
                  </div>
                </div>

                <div className="flex gap-3.5 p-3.5 rounded-2xl bg-[#FAF9F6] border border-zinc-200/70">
                  <div className="w-10 h-10 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1A1A1D]">98.5% On-Time Rates</h4>
                    <p className="text-xs text-zinc-600 mt-0.5 leading-relaxed">UAE-wide SLA achievement in domestic routing.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => document.getElementById('order-wizard')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-7 py-3.5 bg-[#1A1A1D] hover:bg-[#2A2A2E] text-white rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-md cursor-pointer"
                >
                  <span>Explore Our Platform</span>
                  <ArrowRight className={`w-4 h-4 text-[#93C5FD] ${isRTL ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>

            {/* Right Column: Visual Photos */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 h-full items-stretch">
              <div className="col-span-12 rounded-[1.8rem] overflow-hidden border border-zinc-200/80 shadow-xs h-[250px]">
                <img src={sectorContainer} alt="Modern warehouse" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </div>

              <div className="col-span-12 rounded-[1.8rem] overflow-hidden border border-zinc-200/80 shadow-xs h-[190px]">
                <img src={heroTruck} alt="Logistics delivery truck" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* SOLUTIONS/ESTIMATOR SECTION - Warm Studio Theme */}
      <section id="pricing-calculator" className="w-full py-20 sm:py-24 bg-[#FAF9F6] text-[#1A1A1D] relative overflow-hidden border-t border-zinc-200/70">
        {/* Ambient Studio Pastels */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#DBEAFE]/55 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#FEF9C3]/55 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 relative z-10 text-center">
          <div className="space-y-4">
            <span className="px-4.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[11px] font-black uppercase tracking-widest inline-block">
              {content.estimatorBadge}
            </span>
            <h2 className="text-3xl md:text-[2.60rem] font-extrabold tracking-tight max-w-2xl mx-auto leading-tight text-[#1A1A1D]">
              {content.estimatorTitle}
            </h2>
            <p className="text-zinc-600 font-medium text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
              {content.estimatorDesc}
            </p>
          </div>

          <div className="w-full max-w-4xl mx-auto bg-white border border-zinc-200/90 p-6 sm:p-8 md:p-10 rounded-[2.25rem] shadow-[0_24px_60px_rgba(26,26,29,0.06)] text-start">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-zinc-700 font-black block mb-2">{content.pricingSource}</label>
                <select 
                  value={estSource}
                  onChange={(e) => setEstSource(e.target.value)}
                  className="w-full h-12 bg-[#FAF9F6] border border-zinc-200 rounded-xl px-4 text-xs font-semibold text-[#1A1A1D] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none transition-all cursor-pointer"
                >
                  <option value="DXB" className="bg-white text-[#1A1A1D]">Dubai Hub (DXB)</option>
                  <option value="AUH" className="bg-white text-[#1A1A1D]">Abu Dhabi Terminal (AUH)</option>
                  <option value="SHJ" className="bg-white text-[#1A1A1D]">Sharjah Center (SHJ)</option>
                  <option value="AJM" className="bg-white text-[#1A1A1D]">Ajman Dispatch (AJM)</option>
                  <option value="RAK" className="bg-white text-[#1A1A1D]">Ras Al Khaimah Terminal (RAK)</option>
                  <option value="UAQ" className="bg-white text-[#1A1A1D]">Umm Al Quwain Center (UAQ)</option>
                  <option value="FUJ" className="bg-white text-[#1A1A1D]">Fujairah Hub (FUJ)</option>
                  <option value="AAN" className="bg-white text-[#1A1A1D]">Al Ain Hub (AAN)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-zinc-700 font-black block mb-2">{content.pricingTarget}</label>
                <select 
                  value={estTarget}
                  onChange={(e) => setEstTarget(e.target.value)}
                  className="w-full h-12 bg-[#FAF9F6] border border-zinc-200 rounded-xl px-4 text-xs font-semibold text-[#1A1A1D] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none transition-all cursor-pointer"
                >
                  <option value="DXB" className="bg-white text-[#1A1A1D]">Dubai Hub (DXB)</option>
                  <option value="AUH" className="bg-white text-[#1A1A1D]">Abu Dhabi Terminal (AUH)</option>
                  <option value="SHJ" className="bg-white text-[#1A1A1D]">Sharjah Center (SHJ)</option>
                  <option value="AJM" className="bg-white text-[#1A1A1D]">Ajman Dispatch (AJM)</option>
                  <option value="RAK" className="bg-white text-[#1A1A1D]">Ras Al Khaimah Terminal (RAK)</option>
                  <option value="UAQ" className="bg-white text-[#1A1A1D]">Umm Al Quwain Center (UAQ)</option>
                  <option value="FUJ" className="bg-white text-[#1A1A1D]">Fujairah Hub (FUJ)</option>
                  <option value="AAN" className="bg-white text-[#1A1A1D]">Al Ain Hub (AAN)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-zinc-700 font-black block mb-2">{content.pricingWeight}</label>
                <input 
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={estWeight}
                  onChange={(e) => setEstWeight(Number(e.target.value))}
                  className="w-full h-12 bg-[#FAF9F6] border border-zinc-200 rounded-xl px-4 text-xs font-semibold text-[#1A1A1D] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-wider text-zinc-700 font-black block mb-2">{content.pricingWidth}</label>
                <input 
                  type="number"
                  min="5"
                  value={estWidth}
                  onChange={(e) => setEstWidth(Number(e.target.value))}
                  className="w-full h-12 bg-[#FAF9F6] border border-zinc-200 rounded-xl px-4 text-xs font-semibold text-[#1A1A1D] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-wider text-zinc-700 font-black block mb-2">{content.pricingLength}</label>
                <input 
                  type="number"
                  min="5"
                  value={estLength}
                  onChange={(e) => setEstLength(Number(e.target.value))}
                  className="w-full h-12 bg-[#FAF9F6] border border-zinc-200 rounded-xl px-4 text-xs font-semibold text-[#1A1A1D] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-wider text-zinc-700 font-black block mb-2">Height (cm)</label>
                <input 
                  type="number"
                  min="5"
                  value={estHeight}
                  onChange={(e) => setEstHeight(Number(e.target.value))}
                  className="w-full h-12 bg-[#FAF9F6] border border-zinc-200 rounded-xl px-4 text-xs font-semibold text-[#1A1A1D] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none transition-all"
                />
              </div>
            </div>

            {/* Options: Priority Express (PPX) */}
            <div className="mt-5 pt-5 border-t border-zinc-200/80 flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2.5 cursor-pointer bg-[#F8FAFF] hover:bg-[#EFF6FF] px-3.5 py-2 rounded-xl border border-[#BFDBFE] transition-colors select-none">
                <input
                  type="checkbox"
                  checked={estIsExpress}
                  onChange={(e) => setEstIsExpress(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#1D4ED8]"
                />
                <span className="text-xs font-bold text-[#1A1A1D]">
                  ⚡ {isRTL ? 'أولوية التوصيل السريع (PPX)' : 'Priority Express (PPX)'}
                </span>
                <span className="text-[10px] text-[#1D4ED8] font-bold bg-[#EFF6FF] px-2 py-0.5 rounded-full border border-[#BFDBFE]">
                  {isRTL ? 'ترقية الأولوية' : '+10.00 AED'}
                </span>
              </label>

              <div className="flex items-center gap-2 text-[11px] text-zinc-600">
                <span className="flex items-center gap-1.5 text-[#1A1A1D] font-bold">
                  <Shield className="w-3.5 h-3.5 text-[#1D4ED8]" /> 5% UAE VAT Inclusive (TRN: {settings?.vatTrnNumber || '100492837200003'})
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between text-[11px] text-zinc-600 mt-3 pt-3 border-t border-zinc-200/70 gap-2">
              <span className="text-zinc-600 font-medium text-[10px]">
                {isRTL ? 'مطابق تماماً لأسعار بوابة التاجر ونظام الربط المباشر' : 'Matches Merchant Portal & Direct Carrier Integration Rates'}
              </span>
              <div className="flex items-center gap-2">
                {user?.role === 'admin' ? (
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#1D4ED8] text-[10px] font-bold">👑 Admin View:</span>
                    <div className="inline-flex bg-[#FAF9F6] p-0.5 rounded-full border border-zinc-200">
                      <button
                        type="button"
                        onClick={() => setTariffTier('merchant')}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                          tariffTier === 'merchant' ? 'bg-[#1A1A1D] text-white' : 'text-zinc-600'
                        }`}
                      >
                        Wholesale Cost
                      </button>
                      <button
                        type="button"
                        onClick={() => setTariffTier('guest')}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                          tariffTier === 'guest' ? 'bg-[#1A1A1D] text-white' : 'text-zinc-600'
                        }`}
                      >
                        Public Selling Fee
                      </button>
                    </div>
                  </div>
                ) : user?.role === 'merchant' ? (
                  <span className="text-[#1D4ED8] font-bold flex items-center gap-1 text-[10px]">
                    💼 {isRTL ? 'تعرفة شركاء المتاجر المعتمدة' : 'Merchant Partner Contract Tariff'}
                  </span>
                ) : (
                  <span className="text-zinc-600 font-medium text-[10px]">
                    {isRTL ? 'تعرفة الزوار المعتمدة من الإدارة' : 'Public Retail Tariff (Admin Configured)'}
                  </span>
                )}
              </div>
            </div>

            <button 
              onClick={() => {
                setCalculating(true);
                setTimeout(() => {
                  setCalculating(false);
                  
                  // Map airport/city codes to Emirate names for unified calculation
                  const emirateMap: Record<string, string> = {
                    'DXB': 'Dubai',
                    'AUH': 'Abu Dhabi',
                    'SHJ': 'Sharjah',
                    'AJM': 'Ajman',
                    'RAK': 'Ras Al Khaimah',
                    'UAQ': 'Umm Al Quwain',
                    'FUJ': 'Fujairah',
                    'AAN': 'Abu Dhabi'
                  };

                  const originName = emirateMap[estSource] || estSource;
                  const destName = emirateMap[estTarget] || estTarget;
                  const isInterEmirate = originName.toLowerCase() !== destName.toLowerCase();
                  
                  const volWeight = (estWidth * estLength * estHeight) / 5000;
                  const chargeableWeight = Math.max(estWeight, volWeight);
                  const userTier: 'merchant' | 'user' | 'guest' = user?.role === 'merchant' 
                    ? 'merchant' 
                    : user?.role === 'admin' 
                    ? tariffTier 
                    : user 
                    ? 'user' 
                    : 'guest';
                  
                  const isTargetRemote = isUaeRemoteArea(destName).isRemote;
                  const results = [];
                  
                  // 1. Noon RoD Dynamic Pricing (Intra-Emirate Hyperlocal Wholesale + Margin)
                  const noonConfig = courierConfigs?.noon;
                  const noonBreakdown = calculateFreightBreakdown({
                    courierId: 'noon',
                    userRole: userTier,
                    shipmentType: 'domestic',
                    weightKg: chargeableWeight,
                    lengthCm: estLength,
                    widthCm: estWidth,
                    heightCm: estHeight,
                    distanceKm: isInterEmirate ? 120 : 12,
                    originEmirate: originName,
                    destEmirate: destName,
                    isExpress: estIsExpress,
                    isRemoteArea: isTargetRemote,
                    courierConfigs,
                    settings
                  });

                  results.push({
                    courier: 'Noon',
                    basePrice: noonBreakdown.baseFee,
                    weightSurcharge: noonBreakdown.weightFee,
                    expressSurcharge: noonBreakdown.expressFee,
                    routeSurcharge: noonBreakdown.routeFee,
                    volumeSurcharge: noonBreakdown.distanceFee,
                    totalPrice: noonBreakdown.total,
                    duration: isInterEmirate ? 'Intra-Emirate Only' : 'Same-Day On-Demand (1-3 hrs)',
                    routeType: isInterEmirate ? 'Local Only' : 'Hyperlocal Courier (Noon RoD)',
                    isAvailable: noonBreakdown.isEligible,
                    hasIntegration: noonConfig ? noonConfig.status === 'Active' : true,
                    restrictionMsg: noonBreakdown.isEligible 
                      ? null 
                      : (noonBreakdown.ineligibilityReason || (isRTL ? 'خدمة نون متاحة للتوصيل الفوري داخل نفس الإمارة فقط' : 'Noon RoD bike courier available intra-emirate only (e.g. Dubai to Dubai)'))
                  });

                  // 2. Aramex Express Dynamic Pricing (National Linehaul 7 Emirates)
                  const aramexConfig = courierConfigs?.aramex;
                  const aramexBreakdown = calculateFreightBreakdown({
                    courierId: 'aramex',
                    userRole: userTier,
                    shipmentType: 'domestic',
                    weightKg: chargeableWeight,
                    lengthCm: estLength,
                    widthCm: estWidth,
                    heightCm: estHeight,
                    distanceKm: isInterEmirate ? 120 : 12,
                    originEmirate: originName,
                    destEmirate: destName,
                    isExpress: estIsExpress,
                    isRemoteArea: isTargetRemote,
                    courierConfigs,
                    settings
                  });

                  results.push({
                    courier: 'Aramex',
                    basePrice: aramexBreakdown.baseFee,
                    weightSurcharge: aramexBreakdown.weightFee,
                    expressSurcharge: aramexBreakdown.expressFee,
                    routeSurcharge: aramexBreakdown.routeFee,
                    volumeSurcharge: 0,
                    totalPrice: aramexBreakdown.total,
                    duration: isTargetRemote ? '48-72 Hours (Remote Area ODA)' : 'Next-Day Guaranteed (24h)',
                    routeType: isInterEmirate ? 'National Express (Inter-Emirate Linehaul)' : 'Domestic Express',
                    isAvailable: true,
                    hasIntegration: aramexConfig ? aramexConfig.status === 'Active' : true
                  });

                  // 3. FedEx Express (National Linehaul 7 Emirates)
                  const fedexConfig = courierConfigs?.fedex;
                  const fedexBase = isInterEmirate ? 26 : 20;
                  const fedexWeightFee = chargeableWeight > 5 ? (chargeableWeight - 5) * 2.0 : 0;
                  const fedexExpressFee = estIsExpress ? 10 : 0;
                  const fedexRemoteFee = isTargetRemote ? 15 : 0;
                  const fedexSubtotal = fedexBase + fedexWeightFee + fedexExpressFee + fedexRemoteFee;
                  const fedexVat = parseFloat((fedexSubtotal * 0.05).toFixed(2));
                  const fedexTotal = parseFloat((fedexSubtotal + fedexVat).toFixed(2));

                  results.push({
                    courier: 'FedEx',
                    basePrice: fedexBase,
                    weightSurcharge: fedexWeightFee,
                    expressSurcharge: fedexExpressFee,
                    routeSurcharge: isInterEmirate ? 6 : 0,
                    volumeSurcharge: 0,
                    totalPrice: fedexTotal,
                    duration: isTargetRemote ? '48-72 Hours Transit' : '1-2 Days Standard Express',
                    routeType: isInterEmirate ? 'National Express (Linehaul)' : 'Domestic Express',
                    isAvailable: true,
                    hasIntegration: true
                  });

                  // 4. DHL Express (Priority Messenger & Linehaul)
                  const dhlConfig = courierConfigs?.dhl;
                  const dhlBase = isInterEmirate ? 42 : 30;
                  const dhlWeightFee = chargeableWeight > 3 ? (chargeableWeight - 3) * 2.5 : 0;
                  const dhlExpressFee = estIsExpress ? 15 : 0;
                  const dhlRemoteFee = isTargetRemote ? 20 : 0;
                  const dhlSubtotal = dhlBase + dhlWeightFee + dhlExpressFee + dhlRemoteFee;
                  const dhlVat = parseFloat((dhlSubtotal * 0.05).toFixed(2));
                  const dhlTotal = parseFloat((dhlSubtotal + dhlVat).toFixed(2));

                  results.push({
                    courier: 'DHL',
                    basePrice: dhlBase,
                    weightSurcharge: dhlWeightFee,
                    expressSurcharge: dhlExpressFee,
                    routeSurcharge: isInterEmirate ? 12 : 0,
                    volumeSurcharge: 0,
                    totalPrice: dhlTotal,
                    duration: isInterEmirate ? 'Next-Day Priority Linehaul' : 'Same-Day 2-4h Direct Messenger',
                    routeType: 'Premium Express',
                    isAvailable: true,
                    hasIntegration: true
                  });

                  setEstimateResults(results.sort((a, b) => {
                    if (a.hasIntegration && !b.hasIntegration) return -1;
                    if (!a.hasIntegration && b.hasIntegration) return 1;
                    return a.totalPrice - b.totalPrice;
                  }));
                }, 800);
              }}
              className="w-full h-13 bg-[#1A1A1D] hover:bg-[#2A2A2E] text-white font-black text-xs uppercase tracking-widest rounded-full transition-colors shadow-lg mt-6 flex items-center justify-center gap-2 cursor-pointer"
            >
              {calculating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#93C5FD]" />
                  <span>Calculating Corridor Tariff...</span>
                </>
              ) : (
                <>
                  <Calculator className="w-4 h-4 text-[#93C5FD]" />
                  <span>{content.pricingEstimateBtn}</span>
                </>
              )}
            </button>

            <AnimatePresence>
              {estimateResults && !calculating && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-8 pt-8 border-t border-zinc-200/80 space-y-4"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-[11px] font-black uppercase text-[#1D4ED8] tracking-wider block text-start">
                      {isRTL ? 'الأسعار الفعلية المعتمدة من إعدادات الإدارة' : 'Calculated Real-Time Rates (Admin Tariff)'}
                    </span>
                    <span className="text-[10px] text-[#1A1A1D] font-bold bg-[#FAF9F6] px-3 py-1 rounded-full border border-zinc-200 flex items-center gap-1.5">
                      <span>{user?.role === 'merchant' ? '🏷️ Merchant Partner Tariff' : user ? '🏷️ Member Tier' : tariffTier === 'merchant' ? '🏷️ Merchant Wholesale Tariff' : '🏷️ Public Retail Tariff'}</span>
                      <span className="text-zinc-400">•</span>
                      <span>{isRTL ? 'شامل ضريبة 5%' : '5% VAT inclusive'}</span>
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {estimateResults.map((result, idx) => {
                      const isFeatured = idx === 0 && result.isAvailable !== false && result.hasIntegration;
                      const isDimmed = !result.hasIntegration;

                      let tagColor = 'bg-white text-[#1A1A1D] border-zinc-200';
                      if (result.courier === 'Noon') tagColor = 'bg-[#FEF9C3] text-[#1A1A1D] border-amber-300';
                      if (result.courier === 'Aramex') tagColor = 'bg-red-50 text-red-700 border-red-200';
                      if (result.courier === 'DHL') tagColor = 'bg-orange-50 text-orange-800 border-orange-200';
                      if (result.courier === 'FedEx') tagColor = 'bg-purple-50 text-purple-800 border-purple-200';
                      
                      return (
                        <div 
                          key={idx} 
                          className={`rounded-[1.6rem] p-5 flex flex-col justify-between transition-all ${
                            isFeatured
                              ? 'bg-gradient-to-b from-[#1D4ED8] via-[#1A1A1D] to-[#1A1A1D] text-white shadow-[0_18px_40px_rgba(26,26,29,0.18)] border border-[#2563EB]/40'
                              : isDimmed 
                              ? 'bg-[#F7F7F9] text-zinc-700 opacity-75 border border-dashed border-zinc-300' 
                              : result.isAvailable === false 
                              ? 'bg-[#F8FAFF] border border-amber-300 text-[#1A1A1D]' 
                              : 'bg-[#FAF9F6] border border-zinc-200/90 text-[#1A1A1D] hover:bg-white shadow-xs'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-4 flex-wrap gap-1.5">
                              <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                                isFeatured ? 'bg-white text-[#1A1A1D] border-white' : tagColor
                              }`}>
                                {result.courier}
                              </span>
                              {result.hasIntegration ? (
                                <span className={`text-[9px] uppercase font-black tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1 border ${
                                  isFeatured
                                    ? 'bg-[#1A1A1D]/60 text-white border-white/25'
                                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                }`}>
                                  <Check className="w-2.5 h-2.5" />
                                  {isRTL ? 'ربط مباشر' : 'Direct API'}
                                </span>
                              ) : (
                                <span className="text-[9px] uppercase font-bold tracking-wider text-zinc-600 bg-zinc-200/70 border border-zinc-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                                  <XCircle className="w-2.5 h-2.5" />
                                  {isRTL ? 'غير مدمج' : 'Not Integrated'}
                                </span>
                              )}
                              {isFeatured && (
                                <span className="text-[9px] uppercase font-black tracking-widest bg-white/15 text-[#FEF9C3] px-2.5 py-0.5 rounded-full">
                                  Best Value
                                </span>
                              )}
                              {result.isAvailable === false && result.hasIntegration && (
                                <span className="text-[9px] uppercase font-black tracking-wider text-amber-900 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                                  <ShieldAlert className="w-2.5 h-2.5" />
                                  Intra-Emirate Only
                                </span>
                              )}
                            </div>
                            <h4 className={`text-2xl font-black ${isFeatured ? 'text-white' : 'text-[#1A1A1D]'}`}>
                              {!result.hasIntegration ? '0.00 AED' : result.isAvailable === false ? 'N/A' : `${result.totalPrice.toFixed(2)} AED`}
                            </h4>
                            <p className={`text-[11px] font-bold mt-1 ${
                              isFeatured
                                ? 'text-zinc-200'
                                : result.isAvailable === false && result.hasIntegration
                                ? 'text-amber-800'
                                : 'text-zinc-600'
                            }`}>
                              {result.duration}
                            </p>
                          </div>
                          
                          <div className={`mt-4 pt-4 border-t space-y-1 ${isFeatured ? 'border-white/15 text-zinc-200' : 'border-zinc-200/80 text-zinc-700'}`}>
                            {result.isAvailable === false && result.hasIntegration ? (
                              <p className="text-[10px] text-amber-900 font-medium leading-tight py-2">
                                {result.restrictionMsg}
                              </p>
                            ) : (
                              <>
                                <div className="flex justify-between text-[10px] font-semibold">
                                  <span>Base Rate</span>
                                  <span>{!result.hasIntegration ? '0.00 AED' : `${result.basePrice.toFixed(2)} AED`}</span>
                                </div>
                                {result.routeSurcharge > 0 && (
                                  <div className="flex justify-between text-[10px] font-semibold">
                                    <span>Linehaul (Inter-Emirate)</span>
                                    <span>+{result.routeSurcharge.toFixed(2)} AED</span>
                                  </div>
                                )}
                                {result.expressSurcharge > 0 && (
                                  <div className="flex justify-between text-[10px] font-semibold">
                                    <span>Priority Express (PPX)</span>
                                    <span>+{result.expressSurcharge.toFixed(2)} AED</span>
                                  </div>
                                )}
                                {result.weightSurcharge > 0 && (
                                  <div className="flex justify-between text-[10px] font-semibold">
                                    <span>Excess Weight</span>
                                    <span>+{result.weightSurcharge.toFixed(2)} AED</span>
                                  </div>
                                )}
                                {isDimmed && (
                                  <p className="text-[9.5px] text-zinc-600 italic pt-1">
                                    {isRTL ? 'غير مدمج بالنظام (0.00 د.إ - بانتظار التعاقد)' : 'Uncontracted Carrier (0.00 AED - Not yet integrated)'}
                                  </p>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── STUDIO FAQ ACCORDION SECTION ── */}
      <section id="faq" className="w-full py-20 sm:py-28 bg-[#FAF9F6] relative border-t border-zinc-200/70 overflow-hidden z-10">
        {/* Ambient Studio Pastels */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[360px] bg-gradient-to-r from-[#DBEAFE]/55 via-[#F8FAFC]/60 to-[#FEF9C3]/55 blur-[110px] pointer-events-none -z-10" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12 relative z-10">
          {/* Header & Badges */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4.5 py-1.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] text-[11px] font-black uppercase tracking-widest shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{content.faqBadge}</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold text-[#1A1A1D] tracking-tight leading-tight">
              {content.faqTitle}
            </h2>

            <p className="text-sm md:text-base text-zinc-600 font-medium leading-relaxed max-w-2xl mx-auto">
              {isRTL 
                ? 'إجابات فورية وشاملة حول خدمات الربط البرمجي للمتاجر، أوقات التوصيل بالإمارات، تسوية أموال الدفع عند الاستلام (COD)، والتتبع المباشر.'
                : 'Everything you need to know about our multi-courier mesh, 1-click e-commerce plugins, guaranteed UAE delivery SLAs, and instant automated COD settlements.'}
            </p>

            {/* Quick Interactive Search Bar */}
            <div className="pt-2 max-w-md mx-auto">
              <div className="relative">
                <Search className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500`} />
                <input
                  type="text"
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  placeholder={tr('Search questions, topics, or keywords...', 'ابحث في الأسئلة الشائعة أو الكلمات المفتاحية...', 'Поиск по вопросам, темам или ключевым словам...')}
                  className={`w-full py-3.5 ${isRTL ? 'pr-11 pl-4' : 'pl-11 pr-4'} bg-white border border-zinc-200/90 rounded-full text-xs sm:text-sm font-semibold text-[#1A1A1D] placeholder:text-zinc-500 outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 shadow-xs transition-all`}
                />
                {faqSearch && (
                  <button 
                    onClick={() => setFaqSearch('')}
                    className={`absolute ${isRTL ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-600 hover:text-[#1A1A1D] px-2 py-0.5 rounded-full hover:bg-zinc-100 transition-colors cursor-pointer`}
                  >
                    {tr('Clear', 'مسح', 'Очистить')}
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {[
                { id: 'all', label: tr('All Topics', 'جميع الأسئلة', 'Все темы'), count: 6 },
                { id: 'integrations', label: tr('APIs & Plugins', 'الربط والمتاجر', 'Интеграции и API'), count: 2 },
                { id: 'shipping', label: tr('Shipping & SLAs', 'الشحن والتوصيل', 'Доставка и SLA'), count: 2 },
                { id: 'cod', label: tr('COD & Payouts', 'التحصيل والمحفظة', 'Наложенный платеж и выплаты'), count: 1 },
                { id: 'tracking', label: tr('Live Tracking', 'التتبع والمساعد الآلي', 'Отслеживание и бот'), count: 1 },
              ].map((cat) => {
                const isActive = faqCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setFaqCategory(cat.id as any)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors duration-200 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#1A1A1D] text-white shadow-md'
                        : 'bg-white hover:bg-[#F8FAFF] text-zinc-700 hover:text-[#1A1A1D] border border-zinc-200/85 shadow-2xs'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${isActive ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-600'}`}>
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* FAQ Accordion List */}
          {(() => {
            const rawFaqs = [
              {
                id: 0,
                cat: 'integrations',
                badge: isRTL ? 'ربط برمجي فوري' : '1-Click API Plugin',
                badgeColor: 'emerald',
                icon: Code2,
                q: content.faq1Q,
                a: content.faq1A,
                highlights: isRTL 
                  ? ['دعم ووكومرس، شوبيفاي، ماجنتو، وWix', 'إصدار بوليصات الشحن AWB والباركود فورياً', 'مزامنة دقيقة للمخزون والطلبات بدون تأخير']
                  : ['WooCommerce, Shopify, Magento & Wix 1-click plugins', 'Automated AWB waybill barcode generation upon checkout', 'Real-time inventory and catalog order synchronization'],
                action: () => {
                  window.dispatchEvent(new CustomEvent('open_smart_chatbot', { detail: { query: 'How to connect Shopify or WooCommerce to Usend?' } }));
                },
                actionText: isRTL ? 'اسأل المساعد الذكي عن الربط' : 'Ask AI Bot about APIs'
              },
              {
                id: 1,
                cat: 'shipping',
                badge: isRTL ? 'تغطية خليجية وعالمية' : 'GCC & Global Corridors',
                badgeColor: 'blue',
                icon: Globe2,
                q: content.faq2Q,
                a: content.faq2A,
                highlights: isRTL
                  ? ['مسارات مباشرة: الرياض، الدوحة، المنامة، ومسقط', 'تخليص جمركي ومناولة سريعة للبضائع', 'إتاحة أولوية الحجز للشركات والمتاجر الكبرى']
                  : ['Direct GCC freight corridors: Riyadh, Doha, Manama, Muscat', 'Automated customs manifests and priority border clearance', 'Priority enterprise volume trials launching next quarter'],
                action: () => {
                  const el = document.getElementById('solutions');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                },
                actionText: isRTL ? 'احسب تكلفة الشحن' : 'Compare Rates'
              },
              {
                id: 2,
                cat: 'tracking',
                badge: isRTL ? 'تتبع فوري بالـ GPS' : 'Live GPS Telemetry',
                badgeColor: 'amber',
                icon: Compass,
                q: content.faq3Q,
                a: content.faq3A,
                highlights: isRTL
                  ? ['إحداثيات جغرافية حية لموقع مندوب التوصيل', 'تنبيهات فورية للمستلم عبر الواتساب والرسائل القصيرة', 'استعلام فوري برقم الطلب REQ عبر المساعد الآلي']
                  : ['Real-time driver GPS coordinates and ETA map visualization', 'Automated customer dispatch SMS and WhatsApp updates', 'Single-click order inquiry directly via AI Assistant Bot'],
                action: () => {
                  window.dispatchEvent(new CustomEvent('open_smart_chatbot', { detail: { query: 'Track order REQ-1001' } }));
                },
                actionText: isRTL ? 'تتبع شحنة تجريبية' : 'Test Live Tracking'
              },
              {
                id: 3,
                cat: 'cod',
                badge: isRTL ? 'تسوية يومية T+1' : 'Automated T+1 COD Payouts',
                badgeColor: 'emerald',
                icon: Coins,
                q: content.faq4Q,
                a: content.faq4A,
                highlights: isRTL
                  ? ['تأكيد رقمي وتوقيع إلكتروني عند الاستلام', 'إيداع فوري بمحفظة التاجر الإلكترونية فور التسليم', 'تحويل آلي للحساب البنكي بدون أي عمولات خفية']
                  : ['Digital recipient signature verification at delivery', 'Instant ledger deposit into your Merchant Wallet upon sign-off', 'Direct UAE bank account remittance with zero hidden fees'],
                action: () => {
                  onNavigate('portal_register');
                },
                actionText: isRTL ? 'افتح حساب تاجر الآن' : 'Create Merchant Account'
              },
              {
                id: 4,
                cat: 'shipping',
                badge: isRTL ? 'توصيل فوري بنفس اليوم' : 'Same-Day Express UAE',
                badgeColor: 'purple',
                icon: Truck,
                q: isRTL ? 'ما هي خيارات ومدد التوصيل داخل دولة الإمارات؟' : 'What are your delivery timeframes across the UAE?',
                a: isRTL 
                  ? 'نوفر خدمة التوصيل الفوري السريع خلال 3 إلى 5 ساعات في دبي والشارقة وعجمان، مع التوصيل القياسي خلال 24 ساعة لكافة إمارات الدولة السبع (بما فيها أبوظبي ورأس الخيمة والفجيرة وأم القيوين).'
                  : 'We provide ultra-fast 3-to-5 hour same-day express dispatches in Dubai, Sharjah, and Ajman, plus guaranteed 24-hour next-day fulfillment across all 7 Emirates with flexible scheduled pickup slots.',
                highlights: isRTL
                  ? ['توصيل فوري خلال 3 ساعات بالمدن الرئيسية', 'تغطية جغرافية شاملة بنسبة 100٪ لكافة الإمارات', 'أسطول متكامل من الدراجات النارية وسيارات النقل المغلقة']
                  : ['3-Hour ultra express delivery in central UAE metros', '100% geographic coverage across all 7 Emirates', 'Dedicated dual-tier motorbike and express van fleet'],
                action: () => {
                  const el = document.getElementById('solutions');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                },
                actionText: isRTL ? 'احسب وقت التوصيل' : 'Calculate Delivery Time'
              },
              {
                id: 5,
                cat: 'integrations',
                badge: isRTL ? 'حماية وتأمين كامل' : '100% Insured & Protected',
                badgeColor: 'rose',
                icon: Shield,
                q: isRTL ? 'كيف تضمنون سلامة الشحنات وإثبات التسليم للعملاء؟' : 'How do you ensure parcel security and digital Proof of Delivery?',
                a: isRTL
                  ? 'تتم حماية كل شحنة عبر كود تحقق رقمي (OTP) يصله العميل مباشرة، وتوثيق تسليم بالصورة الفوتوغرافية (e-POD) مع التوقيع الجغرافي بالـ GPS وتغطية تأمينية شاملة للبضائع حتى 10,000 درهم.'
                  : 'Every parcel is protected with an encrypted one-time PIN (OTP) sent directly to the buyer, accompanied by digital photo Proof-of-Delivery (e-POD), GPS timestamp signatures, and comprehensive cargo insurance.',
                highlights: isRTL
                  ? ['رمز تحقق OTP مشفر على هاتف العميل', 'صورة رقمية وتوقيع إلكتروني موثق جغرافياً', 'تأمين بضائع متكامل أثناء النقل']
                  : ['Encrypted OTP pin validation upon customer handoff', 'Digital photo e-POD with timestamped GPS geotags', 'Comprehensive in-transit cargo insurance cover up to AED 10,000'],
                action: () => {
                  window.dispatchEvent(new CustomEvent('open_smart_chatbot', { detail: { query: 'Tell me about cargo security and insurance coverage' } }));
                },
                actionText: isRTL ? 'تفاصيل حماية الشحنات' : 'Security Details'
              }
            ];

            const filteredFaqs = rawFaqs.filter(item => {
              const matchesCat = faqCategory === 'all' || item.cat === faqCategory;
              if (!matchesCat) return false;
              if (faqSearch.trim()) {
                const s = faqSearch.toLowerCase();
                return item.q.toLowerCase().includes(s) || item.a.toLowerCase().includes(s) || item.badge.toLowerCase().includes(s);
              }
              return true;
            });

            return (
              <div className="space-y-4 max-w-4xl mx-auto">
                {filteredFaqs.length === 0 ? (
                  <div className="p-12 text-center bg-white rounded-3xl border border-zinc-200/80 shadow-xs space-y-3">
                    <HelpCircle className="w-10 h-10 text-zinc-400 mx-auto" />
                    <h3 className="text-base font-bold text-[#1A1A1D]">
                      {tr('No matching questions found', 'لم يتم العثور على نتائج مطابقة', 'Вопросы не найдены')}
                    </h3>
                    <p className="text-xs text-zinc-600 max-w-sm mx-auto">
                      {tr('Try adjusting your search terms or speak directly with our AI logistics bot.', 'جرب البحث بكلمات أخرى أو تواصل مباشرة مع المساعد الآلي.', 'Попробуйте изменить поисковый запрос или обратитесь напрямую к нашему ИИ-помощнику.')}
                    </p>
                    <button
                      onClick={() => { setFaqSearch(''); setFaqCategory('all'); }}
                      className="mt-2 px-5 py-2 bg-[#1A1A1D] hover:bg-[#2A2A2E] rounded-full text-xs font-bold text-white transition-colors cursor-pointer"
                    >
                      {tr('Reset Search', 'إعادة ضبط البحث', 'Сбросить поиск')}
                    </button>
                  </div>
                ) : (
                  filteredFaqs.map((item) => {
                    const isOpen = activeFaq === item.id;
                    const ItemIcon = item.icon;
                    return (
                      <div 
                        key={item.id} 
                        className={`rounded-2xl sm:rounded-3xl transition-all duration-300 overflow-hidden ${
                          isOpen 
                            ? 'bg-white shadow-[0_18px_45px_rgba(37,99,235,0.08)] border-2 border-[#2563EB]/55' 
                            : 'bg-white/90 hover:bg-white border border-zinc-200/85 hover:border-[#2563EB]/40 shadow-xs hover:shadow-md'
                        }`}
                      >
                        <button 
                          onClick={() => setActiveFaq(isOpen ? null : item.id)}
                          className="w-full p-5 sm:p-7 text-start flex items-center justify-between gap-4 focus:outline-hidden cursor-pointer group"
                        >
                          <div className="flex items-center gap-3.5 sm:gap-4.5 min-w-0">
                            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                              isOpen 
                                ? 'bg-[#1A1A1D] text-white shadow-md' 
                                : 'bg-[#EFF6FF] text-[#1D4ED8] group-hover:bg-[#1A1A1D] group-hover:text-white'
                            }`}>
                              <ItemIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                            <div className="space-y-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                  isOpen ? 'bg-[#EFF6FF] text-[#1D4ED8]' : 'bg-zinc-100 text-zinc-700'
                                }`}>
                                  {item.badge}
                                </span>
                              </div>
                              <h3 className={`font-extrabold text-sm sm:text-base md:text-lg tracking-tight transition-colors ${
                                isOpen ? 'text-[#1D4ED8]' : 'text-[#1A1A1D] group-hover:text-[#1D4ED8]'
                              }`}>
                                {item.q}
                              </h3>
                            </div>
                          </div>

                          <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isOpen 
                              ? 'bg-[#1A1A1D] text-white rotate-180 shadow-sm' 
                              : 'bg-zinc-100 text-zinc-600 group-hover:bg-zinc-200 group-hover:text-[#1A1A1D]'
                          }`}>
                            <ChevronDown className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: 'easeInOut' }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 sm:px-7 pb-6 sm:pb-7 pt-1 space-y-4 border-t border-zinc-100">
                                <p className="text-xs sm:text-sm md:text-[15px] text-zinc-600 font-medium leading-relaxed">
                                  {item.a}
                                </p>

                                {/* Key Highlights Matrix */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                                  {item.highlights.map((h, hIdx) => (
                                    <div key={hIdx} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAF9F6] border border-zinc-200/80 text-xs font-bold text-[#1A1A1D]">
                                      <Check className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                                      <span className="truncate">{h}</span>
                                    </div>
                                  ))}
                                </div>

                                {/* Contextual Quick Action Button */}
                                <div className="pt-2 flex items-center justify-between">
                                  <button
                                    onClick={item.action}
                                    className="inline-flex items-center gap-1.5 text-xs font-black text-[#1D4ED8] hover:text-[#1E40AF] hover:underline cursor-pointer group/act"
                                  >
                                    <span>{item.actionText}</span>
                                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/act:translate-x-0.5 group-hover/act:-translate-y-0.5 rtl:-scale-x-100" />
                                  </button>
                                  <span className="text-[10px] text-zinc-500 font-mono font-medium">
                                    Verified SLA • 2026
                                  </span>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })
                )}
              </div>
            );
          })()}

          {/* Bottom Help Desk & Support Callout — Warm Peach-to-Lemon Studio Gradient */}
          <div className="max-w-4xl mx-auto rounded-[2.2rem] p-6 sm:p-10 bg-gradient-to-br from-[#DBEAFE] via-[#EFF6FF] to-[#E0F2FE] border border-[#BFDBFE] text-[#1A1A1D] shadow-[0_20px_50px_rgba(26,26,29,0.05)] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-start relative z-10">
              <span className="text-[11px] font-black uppercase tracking-widest text-[#1D4ED8] block">
                {tr('24/7 Operations Desk', 'فريق الدعم والعمليات', 'Круглосуточный центр поддержки')}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A1A1D] tracking-tight">
                {tr('Still have questions about your shipments?', 'هل لديك استفسار لوجستي إضافي؟', 'Остались вопросы по поводу ваших отправлений?')}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 max-w-lg font-medium leading-relaxed">
                {isRTL 
                  ? 'مساعدنا الذكي متاح على مدار الساعة للإجابة، أو يمكنك التحدث مباشرة مع فريق العمليات في دبي.'
                  : 'Our AI Assistant is available 24/7 to answer custom inquiries, or connect directly with our Dubai dispatch engineers.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 relative z-10 shrink-0">
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open_smart_chatbot', { detail: { query: 'I have a custom question about your services' } }));
                }}
                className="px-6 py-3 rounded-full bg-[#1A1A1D] text-white text-xs font-black uppercase tracking-wider hover:bg-[#2A2A2E] transition-colors shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Bot className="w-4 h-4 text-[#93C5FD]" />
                <span>{tr('Chat with AI Bot', 'تحدث مع المساعد الذكي', 'Чат с ИИ-ассистентом')}</span>
              </button>
              <button
                onClick={() => onNavigate('contact_us')}
                className="px-6 py-3 rounded-full bg-white hover:bg-[#F8FAFF] text-[#1A1A1D] border border-zinc-200 text-xs font-black uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer shadow-2xs"
              >
                <Phone className="w-4 h-4 text-[#1D4ED8]" />
                <span>{tr('Contact Support', 'تواصل معنا', 'Служба поддержки')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} setLoginRole={setLoginRole} setLoginEmail={setLoginEmail} setLoginModalOpen={setLoginModalOpen} content={content} />

      <React.Suspense fallback={null}>
        <SmartChatbot isRTL={isRTL} />
      </React.Suspense>

      {/* Back To Top Button positioned near/beside the AI assistant button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6, x: 10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.6, x: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6.5 right-24 z-40 w-12 h-12 rounded-full bg-white border border-zinc-200 shadow-[0_8px_30px_rgba(26,26,29,0.12)] text-[#1A1A1D] flex items-center justify-center hover:bg-[#1A1A1D] hover:text-white hover:border-[#1A1A1D] transition-colors select-none cursor-pointer group"
            title={tr('Back To Top', 'العودة للأعلى', 'Наверх')}
            id="back-to-top-btn"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      <React.Suspense fallback={null}>
        {guestModalOpen && (
          <GuestOrderModal
            isOpen={guestModalOpen}
            onClose={() => setGuestModalOpen(false)}
            onNavigate={onNavigate}
            onRequestLogin={(email, orderId) => {
              setLoginInitialEmail(email || '');
              setLoginTrackingNotice(orderId || null);
              setLoginRole('user');
              setLoginModalOpen(true);
            }}
          />
        )}
      </React.Suspense>

      <React.Suspense fallback={null}>
        {loginModalOpen && (
          <LoginModal 
            isOpen={loginModalOpen} 
            onClose={() => {
              setLoginModalOpen(false);
              setLoginTrackingNotice(null);
            }} 
            defaultRole={loginRole} 
            onNavigate={onNavigate}
            initialEmail={loginInitialEmail}
            trackingOrderNotice={loginTrackingNotice}
          />
        )}
      </React.Suspense>
    </div>
  );
};

export default LandingPage;