export const translations = {
  fr: {
    // Header
    appTitle: 'OVH Cost Manager',
    appSubtitle: 'Tableau de bord de suivi des coûts OVHcloud',
    export: 'Exporter…',
    markdown: 'Markdown',
    pdf: 'PDF',
    logout: 'Se déconnecter',
    // Account selector (#115)
    account: 'Compte',
    allAccounts: 'Tous les comptes',
    unknownAccount: 'Compte inconnu',
    notConfigured: 'non configuré',
    period: 'Période',
    months3: '3 mois',
    months6: '6 mois',
    months12: '12 mois',
    months24: '24 mois',
    months36: '36 mois',

    // Tabs
    overview: "Vue d'ensemble",
    compare: 'Comparaison',
    trends: 'Tendances',

    // What the page says of the costs of the accounts whose cost source is their Public Cloud
    // usage (CONTEXT.md), and of its months while it shows only such accounts
    usageCostsNotice: 'Les coûts des comptes sans factures sont ceux de leur consommation Public '
      + 'Cloud : prix publics hors taxes, avant remises et crédits Public Cloud. Leurs autres '
      + 'services ne sont pas couverts.',
    usageMonthsNotice: 'Les mois affichés sont ceux de la consommation.',

    // The month in progress (#216), as the month selectors and the month's cost name it, and
    // why no variation of it is computed
    monthInProgress: 'en cours',
    variationMonthInProgress: 'non calculable : mois en cours',
    // The setting that counts it at its projected cost (#214), next to the Trends tab's period
    // selector (#217) and the Compare tab's months A and B (#218), and what the tooltips of their
    // projected amounts give: what the month billed so far, and its projected cost; the Compare
    // tab marks such an amount « projeté »
    projectMonthInProgress: 'Projeter le mois en cours',
    billed: 'facturé',
    projected: 'projeté',

    // KPI Cards
    totalCost: 'Coût total du mois',
    cloudTotal: 'Total Cloud',
    publicCloud: 'Public Cloud',
    dailyAverage: 'Coût moyen / jour',
    over30Days: 'Sur 30 jours',
    activeProjects: 'Projets actifs',
    withConsumption: 'avec consommation',
    vsPreviousMonth: 'vs mois précédent',
    vsPreviousMonthNotComputable: 'non calculable : mois précédent à 0 € ou moins',
    noPreviousData: 'Pas de données précédentes',

    // Budget
    budgetConsumption: 'Consommation du budget',
    used: 'utilisé',
    consumed: 'Consommé',
    budget: 'Budget',

    // Overview
    serviceBreakdown: 'Répartition par service',
    topProjects: 'Top projets consommateurs',
    projectBreakdown: 'Répartition par projet',
    project: 'Projet',
    amount: 'Montant',

    // Compare
    monthA: 'Mois A',
    monthB: 'Mois B',
    vs: 'VS',
    serviceComparison: 'Comparaison par service',
    projectComparison: 'Comparaison par projet',
    variation: 'Variation',
    variationNotComputable: 'non calculable : mois A à 0 € ou moins',
    // The column of the Public Cloud products of a project's comparison (#181)
    product: 'Produit',
    noProjectData: 'Aucune donnée pour ce projet',
    projectProductsFailed: 'Impossible de charger le détail de ce projet.',
    // The chevron of a row of a comparison that unfolds into its services, before the row's
    // label (#192)
    servicesOf: 'Services :',
    servicesFailed: 'Impossible de charger les services de cette ligne.',
    // The chevron of a product of a project's comparison, which unfolds into its charges (#195),
    // and of the Logs Data Platform row, which unfolds into its charges too, and what that row
    // says when the charges of a month could not load (#248)
    chargesOf: 'Charges :',
    chargesFailed: 'Impossible d\'obtenir les charges de cette ligne.',

    // What a click on the header of a column that sorts its table does (#146)
    sortAscending: 'Trier par ordre croissant',
    sortDescending: 'Trier par ordre décroissant',
    // The button that closes every "show all" modal, which shows a cross: what it does, as a
    // screen reader names it (#236)
    close: 'Fermer',

    // Trends
    evolutionOver: 'Évolution sur',
    noDataAvailable: 'Pas de données disponibles pour cette période',
    periodGrowth: 'Croissance sur la période',
    periodGrowthNotComputable: 'non calculable : premier mois à 0 € ou moins',
    overLast: 'Sur les',
    lastMonths: 'derniers mois',
    mostExpensiveMonth: 'Mois le plus coûteux',
    annualProjection: 'Projection annuelle',
    basedOnLastMonth: 'Basé sur le dernier mois',
    // Why it gives none from the month in progress at what it billed so far (#217), and what the
    // cards that give none so say visibly
    annualProjectionMonthInProgress: 'non calculable : dernier mois en cours',
    monthInProgressNote: 'mois en cours',

    // Footer
    syncedVia: 'Données synchronisées via l\'API OVHcloud',
    lastSync: 'Dernière sync',
    bills: 'factures',
    // An account's last synchronisation, when none has succeeded, and its last import that
    // failed since (#124)
    lastSyncNever: 'jamais',
    lastImportFailedOn: 'dernier import échoué le',

    // Loading
    loadingTitle: 'Chargement...',
    loading: 'Chargement des données...',
    // Nothing billed yet (#51)
    noDataYet: 'Pas encore de données',
    noDataYetHint: 'Aucune facture n\'a encore été importée. Lancez un import, ou vérifiez'
      + ' les identifiants de l\'API OVHcloud.',

    // Sync warning
    syncWarning: 'Dernière synchronisation il y a',
    syncWarningDays: 'jours',
    syncWarningAction: 'Exécutez',
    syncWarningToUpdate: 'pour mettre à jour.',
    // With several accounts, the accounts that it names follow (#124)
    staleAccountsWarning: 'Sans synchronisation réussie depuis plus de',
    staleAccountsWarningDays: 'jours :',

    // Manual resync
    resync: 'Synchroniser',
    syncing: 'Synchronisation...',
    syncStarted: 'Synchronisation lancée. Les données se mettront à jour dans quelques instants.',
    syncRateLimited: 'Synchronisation limitée à une fois par heure. Réessayez plus tard.',
    syncRunning: 'Une synchronisation est déjà en cours.',
    syncDisabled: 'La synchronisation est désactivée sur ce serveur (IMPORT_ENABLED=false).',
    syncError: 'Échec du déclenchement de la synchronisation.',
    importHistory: 'Historique des imports',
    importDate: 'Date',
    importType: 'Type',
    importStatusLabel: 'Statut',
    importBills: 'Factures',
    noImportHistory: 'Aucun import enregistré',
    importTypeFull: 'complet',
    importTypePeriod: 'période',
    importTypeDifferential: 'différentiel',
    importStatusRunning: 'en cours',
    importStatusSuccess: 'réussi',
    importStatusFailed: 'échoué',
    importStatusPartial: 'partiel',
    trendByCategory: 'Évolution par catégorie',
    trendByProduct: 'Évolution par produit',
    allProjects: 'Tous les projets',
    costEvolutionOver: 'Évolution des coûts (total) sur',
    overPeriod: 'Sur',
    period3m: '3 mois',
    period6m: '6 mois',
    period1y: '1 an',
    period2y: '2 ans',
    period3y: '3 ans',
    period5y: '5 ans',
    period10y: '10 ans',
    period15y: '15 ans',
    period20y: '20 ans',
    dismiss: 'Fermer',

    // Consumption (Phase 1)
    currentConsumption: 'Consommation en cours',
    publicCloudCredit: 'Crédit Public Cloud restant',
    remainingCredit: 'Crédit restant',
    creditBelowConsumption: 'Le crédit restant est inférieur à la consommation en cours',
    noValidCredit: 'aucun crédit disponible',
    credit: 'crédit',
    credits: 'crédits',
    creditUntil: "jusqu'au",
    creditMonthsRemaining: 'Mois de crédit restants',
    creditMonth: 'mois',
    creditMonths: 'mois',
    creditMonthsBasis: 'base',
    creditMonthsBasisPeriod: 'max. des 3 derniers mois',
    noRecentCloudConsumption: 'aucune consommation sur les 3 derniers mois',
    creditBelowOneMonth: "Le crédit restant ne couvre pas un mois de consommation, le mois en cours compris",
    forecastEndOfMonth: 'Prévision fin de mois',
    consumptionProgress: 'Progression',
    consumptionHistory: 'Historique de consommation',

    // Account (Phase 2)
    accountBalance: 'Solde du compte',
    debtBalance: 'Dette',
    creditBalance: 'Crédits',
    deposits: 'Dépôts',
    netBalance: 'Solde net',
    paymentStatus: 'Statut paiement',
    paid: 'Payé',
    pending: 'En attente',

    // Inventory (Phase 3)
    inventory: 'Public Cloud',
    infrastructure: 'Infrastructure',
    backup: 'Backup',
    carbon: 'Bilan carbone',
    // The carbon footprint and its emission sources (#147)
    carbonFootprint: 'Empreinte carbone',
    manufacturing: 'Fabrication',
    electricity: 'Électricité',
    operations: 'Opérations',
    carbonFailed: "Impossible de charger l'empreinte carbone.",
    marketBased: 'Market-based',
    marketBasedExplanation: "L'empreinte market-based tient compte des contrats d'énergie bas "
      + "carbone d'OVHcloud, au lieu du mix électrique local de chaque datacenter.",
    latestMonthAvailable: 'dernier mois disponible',
    carbonUnknownAccount: "Le compte inconnu n'a pas d'empreinte carbone : elle s'importe "
      + 'compte par compte.',
    carbonNoLongerImported: "Ce compte n'a pas d'empreinte carbone : il n'est plus importé.",
    // The trend of the carbon footprint over 12 months (#154)
    carbonTrend: 'Tendance sur 12 mois',
    carbonTrendFailed: 'Impossible de charger la tendance.',
    emissionSources: "Postes d'émission",
    month: 'Mois',
    seeFigures: 'Voir les chiffres',
    // Each line of the carbon footprint, next to what it cost (#155)
    carbonList: 'Empreinte et coût de chaque élément',
    carbonListFailed: 'Impossible de charger les éléments.',
    carbonItem: 'Élément',
    type: 'Type',
    carbonFootprintKg: 'Empreinte (kgCO₂e)',
    cost: 'Coût',
    carbonIntensity: 'Intensité (kgCO₂e/€)',
    carbonServer: 'Serveur dédié',
    carbonInstance: 'Instance',
    carbonVolume: 'Volume',
    carbonUnnamedServers: 'Serveurs dédiés non nommés par OVHcloud',
    allDatacenters: 'Tous',
    range: 'Gamme',
    // The share of a month's cost that its carbon footprint covers (#157)
    coveredShare: 'Part couverte',
    coveredShareUnderMonths: 'Sous chaque mois, la part de son coût que son empreinte couvre.',
    webCloud: 'Web Cloud',
    domains: 'Domaines',
    dnsZones: 'Zones DNS',
    webHosting: 'Hébergements',
    emails: 'Emails',
    hostingOptions: 'Options',
    dedicatedServers: 'Serveurs dédiés',
    vpsInstances: 'VPS',
    storageServices: 'Stockage',
    // The resource type of the Logs Data Platform services, as OVHcloud names the product in
    // both languages (#246)
    logsDataPlatform: 'Logs Data Platform',
    // The charges of the Logs Data Platform services that the month billed, which keep the
    // wording of the bills, and what they cost in all (#247)
    logsDataPlatformByCharge: 'Logs Data Platform par charge',
    charge: 'Charge',
    logsDataPlatformTotal: 'Total Logs Data Platform',
    cloudProjects: 'Projets Cloud',
    billedAmountsFailed: 'Impossible de charger ce que le mois a facturé à chaque projet.',
    // The header of the column of the list of projects that gives what the bills of the month
    // selected charged each, with the month: « Facturé en septembre 2026 » (#180)
    billedIn: 'Facturé en',
    // Its header while the page names the months by the month of their usage, whose usage the
    // costs are: « Consommation en août 2026 »
    usageIn: 'Consommation en',
    // The mark of a project billed in the month that the list lacks: the inventory of the
    // account whose bills charged it lacks it (#180)
    projectNotInInventory: 'Facturé mais absent de l\'inventaire des projets du compte',
    // The products that no Public Cloud card of its own counts, and the credit (#145)
    otherServices: 'Autres services',
    cloudCreditUsed: 'Crédit Cloud utilisé',
    // And those that have one, which the Compare tab compares too (#181)
    productInstances: 'Instances',
    productObjectStorage: 'Stockage objet',
    productVolumes: 'Volumes',
    productSnapshots: 'Snapshots',
    productSavingsPlans: 'Savings plans',
    productVolumeBackups: 'Sauvegardes de volumes',
    productDatabases: 'Bases de données',
    productLoadBalancers: 'Load balancers',
    productFloatingIps: 'Floating IP',
    productGateways: 'Gateways',
    productAi: 'IA',
    productRegistry: 'Registre',
    productKubernetes: 'Kubernetes',
    productOther: 'Divers',
    productCredits: 'Crédit Public Cloud utilisé',
    // The AI Endpoints models that the month billed, and their tokens (#193)
    aiEndpointsByModel: 'AI Endpoints par modèle',
    model: 'Modèle',
    inputTokens: 'Tokens d\'entrée',
    outputTokens: 'Tokens de sortie',
    aiEndpointsTotal: 'Total AI Endpoints',
    // The cost of each AI Endpoints model month by month, which the Trends tab charts (#196)
    aiEndpointsTrend: 'Évolution des coûts AI Endpoints par modèle',
    // The type of a bucket without a class (#145)
    bucketEmpty: 'Vide',
    bucketEmptyHint: 'Un bucket vide n\'a pas de classe : OVHcloud en donne une à chaque objet',
    bucketUnknownClass: 'Inconnu',
    bucketUnknownClassHint: 'OVHcloud n\'a pas donné la classe de ses objets',
    totalResources: 'Total ressources',
    datacenter: 'Datacenter',
    specs: 'Spécifications',
    expirationDate: 'Date d\'expiration',
    renewal: 'Renouvellement',
    state: 'État',
    resourceTypeBreakdown: 'Répartition par type de ressource',
    expiringSoon: 'Expirations proches',
    expiringIn: 'Expire dans',
    day: 'jour',
    days: 'jours',
    expiredSince: 'Expiré depuis',
    dayAgo: 'jour',
    daysAgo: 'jours',
    noExpirations: 'Aucune expiration proche',
    // The "show all" modal of the services about to expire (#225)
    service: 'Service',
    expiration: 'Expiration',

    // Cloud details (Phase 4)
    instances: 'Instances',
    quotas: 'Quotas',
    flavor: 'Flavor',
    region: 'Région',
    monthlyBilling: 'Facturation mensuelle',
    usedOf: 'utilisé sur',
    cores: 'Cores',
    ram: 'RAM',

    // GPU
    gpuCosts: 'Coûts GPU',
    gpuTotal: 'Total GPU',
    gpuByModel: 'Par modèle GPU',
    gpuByProject: 'Par projet',
    gpuInstances: 'Instances GPU',
    gpuFlavors: 'Types GPU',
    noGpuData: 'Aucune donnée GPU',

    // The kinds of a project's current consumption, as the import names them (#145)
    cloudKindInstance: 'Instances',
    cloudKindInstanceMonthly: 'Instances (forfait mensuel)',
    cloudKindInstanceOption: 'Options d\'instance',
    cloudKindInstanceOptionMonthly: 'Options d\'instance (forfait mensuel)',
    cloudKindInstanceBandwidth: 'Bande passante des instances',
    cloudKindVolume: 'Volumes',
    cloudKindSnapshot: 'Snapshots',
    cloudKindStorage: 'Stockage objet',
    cloudKindKubernetes: 'Kubernetes',
    cloudKindRancher: 'Rancher',
    cloudKindQuantum: 'Quantum',
    cloudKindSavingsPlan: 'Savings plans',
    cloudKindCertification: 'Certifications',
    cloudKindRegistry: 'Registre',
    cloudKindGateway: 'Gateways',
    cloudKindPublicIp: 'IP publiques',
    cloudKindFloatingIp: 'Floating IP',
    cloudKindLoadBalancer: 'Load balancers',
    cloudKindDatabases: 'Bases de données',
    cloudKindColdArchive: 'Stockage Cold Archive',
    cloudKindOther: 'Autres',
  },
  en: {
    // Header
    appTitle: 'OVH Cost Manager',
    appSubtitle: 'OVHcloud cost tracking dashboard',
    export: 'Export…',
    markdown: 'Markdown',
    pdf: 'PDF',
    logout: 'Log out',
    // Account selector (#115)
    account: 'Account',
    allAccounts: 'All accounts',
    unknownAccount: 'Unknown account',
    notConfigured: 'not configured',
    period: 'Period',
    months3: '3 months',
    months6: '6 months',
    months12: '12 months',
    months24: '24 months',
    months36: '36 months',

    // Tabs
    overview: 'Overview',
    compare: 'Compare',
    trends: 'Trends',

    // What the page says of the costs of the accounts whose cost source is their Public Cloud
    // usage (CONTEXT.md), and of its months while it shows only such accounts
    usageCostsNotice: 'The costs of the accounts without bills are those of their Public Cloud '
      + 'usage: public prices before tax, before any discount and Public Cloud credit. Their '
      + 'other services are not covered.',
    usageMonthsNotice: 'The months shown are those of the usage.',

    // The month in progress (#216), as the month selectors and the month's cost name it, and
    // why no variation of it is computed
    monthInProgress: 'in progress',
    variationMonthInProgress: 'cannot be computed: month in progress',
    // The setting that counts it at its projected cost (#214), next to the Trends tab's period
    // selector (#217) and the Compare tab's months A and B (#218), and what the tooltips of their
    // projected amounts give: what the month billed so far, and its projected cost; the Compare
    // tab marks such an amount « projeté »
    projectMonthInProgress: 'Project the month in progress',
    billed: 'billed',
    projected: 'projected',

    // KPI Cards
    totalCost: 'Total monthly cost',
    cloudTotal: 'Cloud Total',
    publicCloud: 'Public Cloud',
    dailyAverage: 'Daily average cost',
    over30Days: 'Over 30 days',
    activeProjects: 'Active projects',
    withConsumption: 'with consumption',
    vsPreviousMonth: 'vs previous month',
    vsPreviousMonthNotComputable: 'cannot be computed: previous month at €0 or below',
    noPreviousData: 'No previous data',

    // Budget
    budgetConsumption: 'Budget consumption',
    used: 'used',
    consumed: 'Consumed',
    budget: 'Budget',

    // Overview
    serviceBreakdown: 'Breakdown by service',
    topProjects: 'Top consuming projects',
    projectBreakdown: 'Breakdown by project',
    project: 'Project',
    amount: 'Amount',

    // Compare
    monthA: 'Month A',
    monthB: 'Month B',
    vs: 'VS',
    serviceComparison: 'Comparison by service',
    projectComparison: 'Comparison by project',
    variation: 'Variation',
    variationNotComputable: 'cannot be computed: month A at €0 or below',
    // The column of the Public Cloud products of a project's comparison (#181)
    product: 'Product',
    noProjectData: 'No data for this project',
    projectProductsFailed: 'The detail of this project could not be loaded.',
    // The chevron of a row of a comparison that unfolds into its services, before the row's
    // label (#192)
    servicesOf: 'Services:',
    servicesFailed: 'The services of this row could not be loaded.',
    // The chevron of a product of a project's comparison, which unfolds into its charges (#195),
    // and of the Logs Data Platform row, which unfolds into its charges too, and what that row
    // says when the charges of a month could not load (#248)
    chargesOf: 'Charges:',
    chargesFailed: 'The charges of this row could not be loaded.',

    // What a click on the header of a column that sorts its table does (#146)
    sortAscending: 'Sort in ascending order',
    sortDescending: 'Sort in descending order',
    // The button that closes every "show all" modal, which shows a cross: what it does, as a
    // screen reader names it (#236)
    close: 'Close',

    // Trends
    evolutionOver: 'Evolution over',
    noDataAvailable: 'No data available for this period',
    periodGrowth: 'Growth over period',
    periodGrowthNotComputable: 'cannot be computed: first month at €0 or below',
    overLast: 'Over the last',
    lastMonths: 'months',
    mostExpensiveMonth: 'Most expensive month',
    annualProjection: 'Annual projection',
    basedOnLastMonth: 'Based on last month',
    // Why it gives none from the month in progress at what it billed so far (#217), and what the
    // cards that give none so say visibly
    annualProjectionMonthInProgress: 'cannot be computed: last month in progress',
    monthInProgressNote: 'month in progress',

    // Footer
    syncedVia: 'Data synchronized via OVHcloud API',
    lastSync: 'Last sync',
    bills: 'bills',
    // An account's last synchronisation, when none has succeeded, and its last import that
    // failed since (#124)
    lastSyncNever: 'never',
    lastImportFailedOn: 'last import failed on',

    // Loading
    loadingTitle: 'Loading...',
    loading: 'Loading data...',
    // Nothing billed yet (#51)
    noDataYet: 'No data yet',
    noDataYetHint: 'No bill has been imported yet. Run an import, or check the OVHcloud API'
      + ' credentials.',

    // Sync warning
    syncWarning: 'Last synchronization was',
    syncWarningDays: 'days ago',
    syncWarningAction: 'Run',
    syncWarningToUpdate: 'to update.',
    // With several accounts, the accounts that it names follow (#124)
    staleAccountsWarning: 'No successful synchronization for more than',
    staleAccountsWarningDays: 'days:',

    // Manual resync
    resync: 'Resync',
    syncing: 'Syncing...',
    syncStarted: 'Sync started. Data will refresh shortly.',
    syncRateLimited: 'Resync is limited to once per hour. Try again later.',
    syncRunning: 'A sync is already running.',
    syncDisabled: 'Sync is disabled on this server (IMPORT_ENABLED=false).',
    syncError: 'Failed to trigger the sync.',
    importHistory: 'Import history',
    importDate: 'Date',
    importType: 'Type',
    importStatusLabel: 'Status',
    importBills: 'Bills',
    noImportHistory: 'No import recorded',
    importTypeFull: 'full',
    importTypePeriod: 'period',
    importTypeDifferential: 'differential',
    importStatusRunning: 'running',
    importStatusSuccess: 'success',
    importStatusFailed: 'failed',
    importStatusPartial: 'partial',
    trendByCategory: 'Cost evolution by category',
    trendByProduct: 'Cost evolution by product',
    allProjects: 'All projects',
    costEvolutionOver: 'Total cost evolution over',
    overPeriod: 'Over',
    period3m: '3 months',
    period6m: '6 months',
    period1y: '1 year',
    period2y: '2 years',
    period3y: '3 years',
    period5y: '5 years',
    period10y: '10 years',
    period15y: '15 years',
    period20y: '20 years',
    dismiss: 'Dismiss',

    // Consumption (Phase 1)
    currentConsumption: 'Current consumption',
    publicCloudCredit: 'Remaining Public Cloud credit',
    remainingCredit: 'Remaining credit',
    creditBelowConsumption: 'The remaining credit is below the current consumption',
    noValidCredit: 'no credit available',
    credit: 'credit',
    credits: 'credits',
    creditUntil: 'until',
    creditMonthsRemaining: 'Months of credit remaining',
    creditMonth: 'month',
    creditMonths: 'months',
    creditMonthsBasis: 'basis',
    creditMonthsBasisPeriod: 'max. of the last 3 months',
    noRecentCloudConsumption: 'no consumption over the last 3 months',
    creditBelowOneMonth: 'The remaining credit does not cover one month of consumption, the current month included',
    forecastEndOfMonth: 'End of month forecast',
    consumptionProgress: 'Progress',
    consumptionHistory: 'Consumption history',

    // Account (Phase 2)
    accountBalance: 'Account balance',
    debtBalance: 'Debt',
    creditBalance: 'Credits',
    deposits: 'Deposits',
    netBalance: 'Net balance',
    paymentStatus: 'Payment status',
    paid: 'Paid',
    pending: 'Pending',

    // Inventory (Phase 3)
    inventory: 'Public Cloud',
    infrastructure: 'Infrastructure',
    backup: 'Backup',
    carbon: 'Carbon footprint',
    // The carbon footprint and its emission sources (#147)
    carbonFootprint: 'Carbon footprint',
    manufacturing: 'Manufacturing',
    electricity: 'Electricity',
    operations: 'Operations',
    carbonFailed: 'Could not load the carbon footprint.',
    marketBased: 'Market-based',
    marketBasedExplanation: "The market-based footprint counts OVHcloud's low-carbon energy "
      + "contracts instead of each datacenter's local electricity mix.",
    latestMonthAvailable: 'latest month available',
    carbonUnknownAccount: 'The Unknown account has no carbon footprint: the footprint is '
      + 'imported account by account.',
    carbonNoLongerImported: 'This account has no carbon footprint: it is no longer imported.',
    // The trend of the carbon footprint over 12 months (#154)
    carbonTrend: '12-month trend',
    carbonTrendFailed: 'Could not load the trend.',
    emissionSources: 'Emission sources',
    month: 'Month',
    seeFigures: 'See the figures',
    // Each line of the carbon footprint, next to what it cost (#155)
    carbonList: 'Footprint and cost of each item',
    carbonListFailed: 'Could not load the items.',
    carbonItem: 'Item',
    type: 'Type',
    carbonFootprintKg: 'Footprint (kgCO₂e)',
    cost: 'Cost',
    carbonIntensity: 'Intensity (kgCO₂e/€)',
    carbonServer: 'Dedicated server',
    carbonInstance: 'Instance',
    carbonVolume: 'Volume',
    carbonUnnamedServers: 'Dedicated servers not named by OVHcloud',
    allDatacenters: 'All',
    range: 'Range',
    // The share of a month's cost that its carbon footprint covers (#157)
    coveredShare: 'Covered share',
    coveredShareUnderMonths: 'Under each month, the share of its cost that its footprint covers.',
    webCloud: 'Web Cloud',
    domains: 'Domains',
    dnsZones: 'DNS zones',
    webHosting: 'Hosting',
    emails: 'Emails',
    hostingOptions: 'Options',
    dedicatedServers: 'Dedicated Servers',
    vpsInstances: 'VPS',
    storageServices: 'Storage',
    // The resource type of the Logs Data Platform services, as OVHcloud names the product in
    // both languages (#246)
    logsDataPlatform: 'Logs Data Platform',
    // The charges of the Logs Data Platform services that the month billed, which keep the
    // wording of the bills, and what they cost in all (#247)
    logsDataPlatformByCharge: 'Logs Data Platform by charge',
    charge: 'Charge',
    logsDataPlatformTotal: 'Logs Data Platform Total',
    cloudProjects: 'Cloud Projects',
    billedAmountsFailed: 'What the month billed each project could not be loaded.',
    // The header of the column of the list of projects that gives what the bills of the month
    // selected charged each, with the month: "Billed in September 2026" (#180)
    billedIn: 'Billed in',
    // Its header while the page names the months by the month of their usage, whose usage the
    // costs are: "Usage in August 2026"
    usageIn: 'Usage in',
    // The mark of a project billed in the month that the list lacks: the inventory of the
    // account whose bills charged it lacks it (#180)
    projectNotInInventory: 'Billed but not in the account\'s project inventory',
    // The products that no Public Cloud card of its own counts, and the credit (#145)
    otherServices: 'Other services',
    cloudCreditUsed: 'Cloud credit used',
    // And those that have one, which the Compare tab compares too (#181)
    productInstances: 'Instances',
    productObjectStorage: 'Object storage',
    productVolumes: 'Volumes',
    productSnapshots: 'Snapshots',
    productSavingsPlans: 'Savings plans',
    productVolumeBackups: 'Volume backups',
    productDatabases: 'Databases',
    productLoadBalancers: 'Load balancers',
    productFloatingIps: 'Floating IPs',
    productGateways: 'Gateways',
    productAi: 'AI',
    productRegistry: 'Container registry',
    productKubernetes: 'Kubernetes',
    productOther: 'Miscellaneous',
    productCredits: 'Public Cloud credit used',
    // The AI Endpoints models that the month billed, and their tokens (#193)
    aiEndpointsByModel: 'AI Endpoints by model',
    model: 'Model',
    inputTokens: 'Input tokens',
    outputTokens: 'Output tokens',
    aiEndpointsTotal: 'AI Endpoints Total',
    // The cost of each AI Endpoints model month by month, which the Trends tab charts (#196)
    aiEndpointsTrend: 'AI Endpoints cost evolution by model',
    // The type of a bucket without a class (#145)
    bucketEmpty: 'Empty',
    bucketEmptyHint: 'An empty bucket has no class: OVHcloud gives one to each object',
    bucketUnknownClass: 'Unknown',
    bucketUnknownClassHint: 'OVHcloud did not give the class of its objects',
    totalResources: 'Total resources',
    datacenter: 'Datacenter',
    specs: 'Specifications',
    expirationDate: 'Expiration date',
    renewal: 'Renewal',
    state: 'State',
    resourceTypeBreakdown: 'Breakdown by resource type',
    expiringSoon: 'Expiring soon',
    expiringIn: 'Expires in',
    day: 'day',
    days: 'days',
    expiredSince: 'Expired',
    dayAgo: 'day ago',
    daysAgo: 'days ago',
    noExpirations: 'No upcoming expirations',
    // The "show all" modal of the services about to expire (#225)
    service: 'Service',
    expiration: 'Expiration',

    // Cloud details (Phase 4)
    instances: 'Instances',
    quotas: 'Quotas',
    flavor: 'Flavor',
    region: 'Region',
    monthlyBilling: 'Monthly billing',
    usedOf: 'used of',
    cores: 'Cores',
    ram: 'RAM',

    // GPU
    gpuCosts: 'GPU Costs',
    gpuTotal: 'GPU Total',
    gpuByModel: 'By GPU model',
    gpuByProject: 'By project',
    gpuInstances: 'GPU Instances',
    gpuFlavors: 'GPU types',
    noGpuData: 'No GPU data',

    // The kinds of a project's current consumption, as the import names them (#145)
    cloudKindInstance: 'Instances',
    cloudKindInstanceMonthly: 'Instances (monthly plan)',
    cloudKindInstanceOption: 'Instance options',
    cloudKindInstanceOptionMonthly: 'Instance options (monthly plan)',
    cloudKindInstanceBandwidth: 'Instance bandwidth',
    cloudKindVolume: 'Volumes',
    cloudKindSnapshot: 'Snapshots',
    cloudKindStorage: 'Object storage',
    cloudKindKubernetes: 'Kubernetes',
    cloudKindRancher: 'Rancher',
    cloudKindQuantum: 'Quantum',
    cloudKindSavingsPlan: 'Savings plans',
    cloudKindCertification: 'Certifications',
    cloudKindRegistry: 'Container registry',
    cloudKindGateway: 'Gateways',
    cloudKindPublicIp: 'Public IPs',
    cloudKindFloatingIp: 'Floating IPs',
    cloudKindLoadBalancer: 'Load balancers',
    cloudKindDatabases: 'Databases',
    cloudKindColdArchive: 'Cold Archive storage',
    cloudKindOther: 'Other',
  }
};
