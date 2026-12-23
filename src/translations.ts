export type LanguageCode = "ar" | "en" | "fr" | "de" | "es" | "zh" | "ru";

export const languageOptions: { code: LanguageCode; name: string; direction: "rtl" | "ltr" }[] = [
  { code: "ar", name: "العربية", direction: "rtl" },
  { code: "en", name: "English", direction: "ltr" },
  { code: "fr", name: "Français", direction: "ltr" },
  { code: "de", name: "Deutsch", direction: "ltr" },
  { code: "es", name: "Español", direction: "ltr" },
  { code: "zh", name: "中文", direction: "ltr" },
  { code: "ru", name: "Русский", direction: "ltr" },
];

const messages = {
  ar: {
    appName: "PI ELECTRONICS LAB", 
    demoCircuit: "دائرة LED تجريبية",
    workspace: "مختبر الإلكترونيات", version: "نسخة تأسيسية 0.1", settings: "الإعدادات", settingsLater: "إعدادات التطبيق ستضاف في مرحلة لاحقة.",
    engineeringWorkspace: "مساحة العمل الهندسية", welcome: "مرحباً بك في مختبرك الإلكتروني", intro: "أنشئ الدوائر، جهّز المكونات، ثم انتقل إلى المحاكاة والتحليل.",
    componentLibrary: "مكتبة المكونات", chooseComponent: "اختر مكوناً لإضافته إلى مساحة الرسم.", source: "مصدر جهد DC", resistor: "مقاومة", led: "صمام LED", ground: "أرضي", libraryFuture: "سنضيف مكتبة موسعة وبيانات فنية لكل مكون لاحقاً.",
    projectName: "اسم المشروع", save: "حفظ", open: "فتح", simulate: "محاكاة", designArea: "مساحة التصميم", componentsCount: "مكونات", circuitDrawing: "مساحة رسم الدائرة الإلكترونية", selectedItem: "العنصر المحدد", guideLines: "خطوط إرشادية وليست توصيلات فعلية",
    properties: "خصائص العنصر", componentType: "نوع المكون", valueDescription: "القيمة / الوصف", itemId: "معرّف العنصر", deleteItem: "حذف العنصر", selectItem: "اختر عنصراً من مساحة التصميم لعرض خصائصه.",
    simulationCard: "المحاكاة الهندسية", simulationDescription: "سيتم دمج محرك SPICE في مرحلة المحاكاة، مع نتائج جهد وتيار حقيقية.", filesCard: "ملفات قابلة للنقل", filesDescription: "يمكنك حفظ المشروع كملف JSON وفتحه لاحقاً من جهاز آخر.", footerStatus: "مشروع قيد التطوير", safety: "لا تستخدم هذه النسخة للتحقق من سلامة دائرة فعلية.",
    initialNotice: "هذه نسخة تأسيسية: محرر الواجهة جاهز، ومحرك المحاكاة سيُضاف في المرحلة الثالثة.", addedPart: "تمت إضافة {component}. هذه المرحلة تحفظ موضع العنصر فقط؛ التوصيل الكهربائي سيأتي في المرحلة الثانية.", deleted: "تم حذف العنصر المحدد.", downloaded: "تم تنزيل ملف المشروع بصيغة JSON على جهازك.", loaded: "تم تحميل المشروع بنجاح.", loadError: "تعذر فتح الملف. اختر ملف مشروع صادر من PI Electronics Lab.", simulationUnavailable: "المحاكاة غير مفعلة في المرحلة الأولى. سنربط محرك SPICE بعد اكتمال محرر التوصيلات.", importedProject: "مشروع مستورد", language: "اللغة"
  },
  en: {
    appName: "PI ELECTRONICS LAB", 
    demoCircuit: "LED Test Circuit",
    workspace: "Electronics Laboratory", version: "Prototype 0.1", settings: "Settings", settingsLater: "App settings will be added in a later stage.",
    engineeringWorkspace: "Engineering Workspace", welcome: "Welcome to your electronics lab", intro: "Create circuits, prepare components, then move on to simulation and analysis.",
    componentLibrary: "Component Library", chooseComponent: "Choose a component to add it to the drawing area.", source: "DC Voltage Source", resistor: "Resistor", led: "LED", ground: "Ground", libraryFuture: "An expanded library and technical data for each component will be added later.",
    projectName: "Project name", save: "Save", open: "Open", simulate: "Simulate", designArea: "Design Area", componentsCount: "components", circuitDrawing: "Electronic circuit drawing area", selectedItem: "Selected item", guideLines: "Guide lines only; these are not actual electrical connections",
    properties: "Component Properties", componentType: "Component type", valueDescription: "Value / Description", itemId: "Component ID", deleteItem: "Delete component", selectItem: "Select a component in the design area to view its properties.",
    simulationCard: "Engineering Simulation", simulationDescription: "The SPICE engine will be integrated in the simulation stage, with real voltage and current results.", filesCard: "Portable Project Files", filesDescription: "Save the project as a JSON file and open it later on another device.", footerStatus: "Work in progress", safety: "Do not use this version to verify the safety of a real circuit.",
    initialNotice: "Prototype version: the interface editor is ready. The simulation engine will be added in stage three.", addedPart: "Added {component}. This stage stores the component position only; electrical wiring will come in stage two.", deleted: "The selected component was deleted.", downloaded: "The project was downloaded to your device as a JSON file.", loaded: "Project loaded successfully.", loadError: "Could not open the file. Choose a project exported from PI Electronics Lab.", simulationUnavailable: "Simulation is not enabled in stage one. The SPICE engine will be connected after the wiring editor is complete.", importedProject: "Imported project", language: "Language"
  },
  fr: {
    appName: "PI ELECTRONICS LAB", 
    demoCircuit: "Circuit LED de test",
    workspace: "Laboratoire d’électronique", version: "Prototype 0.1", settings: "Paramètres", settingsLater: "Les paramètres de l’application seront ajoutés ultérieurement.",
    engineeringWorkspace: "Espace de travail technique", welcome: "Bienvenue dans votre laboratoire électronique", intro: "Créez des circuits, préparez les composants, puis passez à la simulation et à l’analyse.",
    componentLibrary: "Bibliothèque de composants", chooseComponent: "Choisissez un composant à ajouter à la zone de dessin.", source: "Source de tension CC", resistor: "Résistance", led: "LED", ground: "Masse", libraryFuture: "Une bibliothèque étendue et les données techniques de chaque composant seront ajoutées plus tard.",
    projectName: "Nom du projet", save: "Enregistrer", open: "Ouvrir", simulate: "Simuler", designArea: "Zone de conception", componentsCount: "composants", circuitDrawing: "Zone de dessin du circuit électronique", selectedItem: "Élément sélectionné", guideLines: "Lignes indicatives uniquement ; ce ne sont pas des connexions électriques réelles",
    properties: "Propriétés du composant", componentType: "Type de composant", valueDescription: "Valeur / Description", itemId: "Identifiant du composant", deleteItem: "Supprimer le composant", selectItem: "Sélectionnez un composant dans la zone de conception pour voir ses propriétés.",
    simulationCard: "Simulation technique", simulationDescription: "Le moteur SPICE sera intégré à l’étape de simulation, avec des résultats réels de tension et de courant.", filesCard: "Fichiers de projet transférables", filesDescription: "Enregistrez le projet au format JSON et ouvrez-le plus tard sur un autre appareil.", footerStatus: "Projet en cours de développement", safety: "N’utilisez pas cette version pour vérifier la sécurité d’un circuit réel.",
    initialNotice: "Version prototype : l’éditeur d’interface est prêt. Le moteur de simulation sera ajouté à la troisième étape.", addedPart: "{component} ajouté. Cette étape enregistre uniquement sa position ; le câblage électrique sera ajouté à la deuxième étape.", deleted: "Le composant sélectionné a été supprimé.", downloaded: "Le projet a été téléchargé sur votre appareil au format JSON.", loaded: "Projet chargé avec succès.", loadError: "Impossible d’ouvrir le fichier. Choisissez un projet exporté depuis PI Electronics Lab.", simulationUnavailable: "La simulation n’est pas activée à la première étape. Le moteur SPICE sera connecté après la création de l’éditeur de câblage.", importedProject: "Projet importé", language: "Langue"
  },
  de: {
    appName: "PI ELECTRONICS LAB", 
    demoCircuit: "LED-Testschaltung",
    workspace: "Elektroniklabor", version: "Prototyp 0.1", settings: "Einstellungen", settingsLater: "App-Einstellungen werden in einer späteren Phase hinzugefügt.",
    engineeringWorkspace: "Technischer Arbeitsbereich", welcome: "Willkommen in Ihrem Elektroniklabor", intro: "Erstellen Sie Schaltungen, bereiten Sie Bauteile vor und wechseln Sie anschließend zur Simulation und Analyse.",
    componentLibrary: "Bauteilbibliothek", chooseComponent: "Wählen Sie ein Bauteil für den Zeichenbereich aus.", source: "Gleichspannungsquelle", resistor: "Widerstand", led: "LED", ground: "Masse", libraryFuture: "Eine erweiterte Bibliothek und technische Daten zu jedem Bauteil werden später ergänzt.",
    projectName: "Projektname", save: "Speichern", open: "Öffnen", simulate: "Simulieren", designArea: "Konstruktionsbereich", componentsCount: "Bauteile", circuitDrawing: "Zeichenbereich für elektronische Schaltungen", selectedItem: "Ausgewähltes Bauteil", guideLines: "Nur Hilfslinien; dies sind keine tatsächlichen elektrischen Verbindungen",
    properties: "Bauteileigenschaften", componentType: "Bauteiltyp", valueDescription: "Wert / Beschreibung", itemId: "Bauteil-ID", deleteItem: "Bauteil löschen", selectItem: "Wählen Sie im Konstruktionsbereich ein Bauteil aus, um seine Eigenschaften anzuzeigen.",
    simulationCard: "Technische Simulation", simulationDescription: "Die SPICE-Engine wird in der Simulationsphase integriert und liefert echte Spannungs- und Stromwerte.", filesCard: "Übertragbare Projektdateien", filesDescription: "Speichern Sie das Projekt als JSON-Datei und öffnen Sie es später auf einem anderen Gerät.", footerStatus: "Projekt in Entwicklung", safety: "Verwenden Sie diese Version nicht zur Sicherheitsprüfung einer realen Schaltung.",
    initialNotice: "Prototyp: Der Oberflächeneditor ist bereit. Die Simulations-Engine folgt in Phase drei.", addedPart: "{component} hinzugefügt. In dieser Phase wird nur die Position gespeichert; die elektrische Verdrahtung folgt in Phase zwei.", deleted: "Das ausgewählte Bauteil wurde gelöscht.", downloaded: "Das Projekt wurde als JSON-Datei auf Ihr Gerät heruntergeladen.", loaded: "Projekt erfolgreich geladen.", loadError: "Datei konnte nicht geöffnet werden. Wählen Sie eine aus PI Electronics Lab exportierte Projektdatei.", simulationUnavailable: "Die Simulation ist in Phase eins nicht aktiviert. Die SPICE-Engine wird nach Fertigstellung des Verdrahtungseditors verbunden.", importedProject: "Importiertes Projekt", language: "Sprache"
  },
  es: {
    appName: "PI ELECTRONICS LAB", 
    demoCircuit: "Circuito de prueba LED",
    workspace: "Laboratorio de electrónica", version: "Prototipo 0.1", settings: "Configuración", settingsLater: "La configuración de la aplicación se añadirá en una etapa posterior.",
    engineeringWorkspace: "Espacio de trabajo de ingeniería", welcome: "Bienvenido a tu laboratorio electrónico", intro: "Crea circuitos, prepara componentes y después pasa a la simulación y al análisis.",
    componentLibrary: "Biblioteca de componentes", chooseComponent: "Elige un componente para añadirlo al área de dibujo.", source: "Fuente de voltaje CC", resistor: "Resistencia", led: "LED", ground: "Tierra", libraryFuture: "Más adelante se añadirá una biblioteca ampliada con datos técnicos de cada componente.",
    projectName: "Nombre del proyecto", save: "Guardar", open: "Abrir", simulate: "Simular", designArea: "Área de diseño", componentsCount: "componentes", circuitDrawing: "Área de dibujo del circuito electrónico", selectedItem: "Elemento seleccionado", guideLines: "Solo líneas de guía; no son conexiones eléctricas reales",
    properties: "Propiedades del componente", componentType: "Tipo de componente", valueDescription: "Valor / Descripción", itemId: "ID del componente", deleteItem: "Eliminar componente", selectItem: "Selecciona un componente en el área de diseño para ver sus propiedades.",
    simulationCard: "Simulación de ingeniería", simulationDescription: "El motor SPICE se integrará en la etapa de simulación, con resultados reales de voltaje y corriente.", filesCard: "Archivos de proyecto transferibles", filesDescription: "Puedes guardar el proyecto como archivo JSON y abrirlo después en otro dispositivo.", footerStatus: "Proyecto en desarrollo", safety: "No utilices esta versión para comprobar la seguridad de un circuito real.",
    initialNotice: "Versión prototipo: el editor de interfaz está listo. El motor de simulación se añadirá en la tercera etapa.", addedPart: "Se añadió {component}. En esta etapa solo se guarda la posición; las conexiones eléctricas llegarán en la segunda etapa.", deleted: "Se eliminó el componente seleccionado.", downloaded: "El proyecto se descargó en tu dispositivo como archivo JSON.", loaded: "Proyecto cargado correctamente.", loadError: "No se pudo abrir el archivo. Elige un proyecto exportado desde PI Electronics Lab.", simulationUnavailable: "La simulación no está habilitada en la primera etapa. El motor SPICE se conectará cuando esté listo el editor de conexiones.", importedProject: "Proyecto importado", language: "Idioma"
  },
  zh: {
    appName: "PI ELECTRONICS LAB", 
    demoCircuit: "LED 测试电路",
    workspace: "电子实验室", version: "原型版本 0.1", settings: "设置", settingsLater: "应用设置将在后续阶段添加。",
    engineeringWorkspace: "工程工作区", welcome: "欢迎来到电子实验室", intro: "创建电路、准备元件，然后进行仿真与分析。",
    componentLibrary: "元件库", chooseComponent: "选择一个元件并将其添加到绘图区。", source: "直流电压源", resistor: "电阻", led: "LED", ground: "接地", libraryFuture: "后续将添加更完整的元件库及每个元件的技术资料。",
    projectName: "项目名称", save: "保存", open: "打开", simulate: "仿真", designArea: "设计区域", componentsCount: "个元件", circuitDrawing: "电子电路绘图区", selectedItem: "已选元件", guideLines: "仅为辅助线，并非真实电气连接",
    properties: "元件属性", componentType: "元件类型", valueDescription: "数值 / 描述", itemId: "元件编号", deleteItem: "删除元件", selectItem: "请在设计区域选择一个元件以查看其属性。",
    simulationCard: "工程仿真", simulationDescription: "将在仿真阶段集成 SPICE 引擎，并提供真实的电压和电流结果。", filesCard: "可移植项目文件", filesDescription: "可以将项目保存为 JSON 文件，并在其他设备上打开。", footerStatus: "项目开发中", safety: "请勿使用此版本验证真实电路的安全性。",
    initialNotice: "原型版本：界面编辑器已就绪。仿真引擎将在第三阶段加入。", addedPart: "已添加{component}。此阶段仅保存元件位置；电气连接将在第二阶段加入。", deleted: "已删除所选元件。", downloaded: "项目已作为 JSON 文件下载到您的设备。", loaded: "项目加载成功。", loadError: "无法打开文件。请选择从 PI Electronics Lab 导出的项目文件。", simulationUnavailable: "第一阶段尚未启用仿真。连接编辑器完成后将接入 SPICE 引擎。", importedProject: "导入的项目", language: "语言"
  },
  ru: {
    appName: "PI ELECTRONICS LAB", workspace: "Лаборатория электроники", version: "Прототип 0.1", settings: "Настройки", settingsLater: "Настройки приложения будут добавлены на следующем этапе.",
    engineeringWorkspace: "Инженерная рабочая область", welcome: "Добро пожаловать в электронную лабораторию", intro: "Создавайте схемы, добавляйте компоненты, затем переходите к моделированию и анализу.",
    componentLibrary: "Библиотека компонентов", chooseComponent: "Выберите компонент, чтобы добавить его на рабочее поле.", source: "Источник постоянного напряжения", resistor: "Резистор", led: "Светодиод", ground: "Земля", libraryFuture: "Позже будет добавлена расширенная библиотека и технические данные компонентов.",
    projectName: "Название проекта", save: "Сохранить", open: "Открыть", simulate: "Моделировать", designArea: "Область проектирования", componentsCount: "компонентов", circuitDrawing: "Область рисования электронной схемы", selectedItem: "Выбранный элемент", guideLines: "Только вспомогательные линии; это не реальные электрические соединения",
    properties: "Свойства компонента", componentType: "Тип компонента", valueDescription: "Значение / Описание", itemId: "Идентификатор компонента", deleteItem: "Удалить компонент", selectItem: "Выберите компонент в области проектирования, чтобы увидеть его свойства.",
    simulationCard: "Инженерное моделирование", simulationDescription: "На этапе моделирования будет интегрирован движок SPICE с реальными результатами напряжения и тока.", filesCard: "Переносимые файлы проекта", filesDescription: "Сохраните проект в формате JSON и откройте его позже на другом устройстве.", footerStatus: "Проект в разработке", safety: "Не используйте эту версию для проверки безопасности реальной электрической схемы.",
    initialNotice: "Пробная версия: редактор интерфейса готов. Движок моделирования будет добавлен на третьем этапе.", addedPart: "Добавлен компонент: {component}. На этом этапе сохраняется только его положение; электрические соединения появятся на втором этапе.", deleted: "Выбранный компонент удалён.", downloaded: "Проект загружен на ваше устройство в виде файла JSON.", loaded: "Проект успешно загружен.", loadError: "Не удалось открыть файл. Выберите проект, экспортированный из PI Electronics Lab.", simulationUnavailable: "Моделирование не включено на первом этапе. Движок SPICE будет подключён после завершения редактора соединений.", importedProject: "Импортированный проект", language: "Язык"
  }
} as const;

export const translations = messages;
