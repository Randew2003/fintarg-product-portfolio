/** Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd. See LICENSE. */
export const BRAND = { name:'Fintarg', tagline:'Personal & Business Finance OS', company:'Raxwo (Pvt) Ltd', logo:'/brand/fintarg-logo-full.png', logoLight:'/brand/fintarg-logo-full-light.png', icon:'/brand/fintarg-icon.png', appUrl:'https://fintarg-official.vercel.app/', welcomeUrl:'https://fintarg-official.vercel.app/welcome', whatsapp:'', email:'', phone:'', address:'Sri Lanka' };
export const HERO = { headline:'Take total control of your month.', sub:'Manage your income, expenses, savings goals, salary, and business finances in one intelligent financial workspace. Plan your cashflow and make informed financial decisions with confidence.' };
export const NAV = [['overview','Overview'],['features','Features'],['customers','Customers'],['videos','Videos'],['pricing','Price'],['feedback','Feedback'],['gallery','Gallery'],['stack','Stack'],['about','About'],['contact','Contact']];
export const STATS = [['💼','3','Financial Workspaces'],['🧾','7','Financial Ledger Categories'],['📊','4','Financial Analysis Views'],['💰','LKR','Built for Sri Lanka']];
export const CLIENTS = Array.from({length:8},(_,i)=>({name:`Approved customer ${i+1} — pending`,logo:''}));

export const ROLES = [
 {id:'personal',emoji:'👤',name:'Personal & Salary',intro:'Personal finance and salary planning in one connected workspace.',modules:[
  {emoji:'📊',title:'Financial Dashboard',shot:'fintarg-dashboard',desc:'Monitor bank liquidity, monthly income, expenses, daily budget, net position, and financial health.',subtopics:['Monthly financial overview','Bank liquidity','Daily budget','Net position'],steps:['Sign in and open Dashboard','Review the current month summary cards','Open a financial area to review its records']},
  {emoji:'💳',title:'Accounts & Cards',shot:'fintarg-accounts',desc:'Organize financial accounts and review available balances.',subtopics:['Financial accounts','Account balances','Cash wallet','Account and card records'],steps:['Open Financial','Choose Accounts & Cards','Add or review an account record']},
  {emoji:'💰',title:'Income & Expenses',shot:'fintarg-income-expenses',desc:'Record personal income and expenses and understand spending activity.',subtopics:['Income records','Expense records','Transaction history','Expense categories'],steps:['Open Financial','Choose Income or Expenses','Add the record and review the updated history']},
  {emoji:'🧾',title:'Payments, Loans & Pawned Items',shot:'fintarg-commitments',desc:'Manage financial commitments and their related records.',subtopics:['Finance payments','Loan records','Pawned items','Payment obligations'],steps:['Open Financial','Choose Finance, Loans, or Pawned Items','Add or review the relevant commitment']},
  {emoji:'💵',title:'Salary & Payday',shot:'fintarg-salary',desc:'Organize employment profiles, salary information, and payday schedules.',subtopics:['Employment profiles','Salary details','Payday planning','Salary-related financial management'],steps:['Open Salary & Payday','Complete the employment and salary details','Review payday information and planning summaries']},
  {emoji:'🎯',title:'Personal Financial Goals',shot:'fintarg-goals',desc:'Set savings targets and track financial progress.',subtopics:['Savings goals','Goal contributions','Target progress','Monthly spending budgets'],steps:['Open Financial Goals','Create a goal with its target and timeline','Record contributions and review progress']},
 ]},
 {id:'business',emoji:'🏢',name:'Business',intro:'Company, outlet, and business financial management for owners and entrepreneurs.',modules:[
  {emoji:'🏢',title:'Business Workspace',shot:'fintarg-business',desc:'Organize companies and business operations in a connected financial workspace.',subtopics:['Companies','Business profiles','Branches','Outlets'],steps:['Open Advanced and choose Business','Create or select a company','Review its company and outlet workspace']},
  {emoji:'🏪',title:'Outlets & Sales',shot:'fintarg-outlets',desc:'Manage outlet-level and sales-related financial information.',subtopics:['Branch operations','Outlet records','Sales information','Commercial activity'],steps:['Select a company in Business Workspace','Add or select an outlet','Review and manage its sales records']},
  {emoji:'📒',title:'Finances & Ledger',shot:'fintarg-business-finances',desc:'Monitor business income, costs, utilities, and operating expenses.',subtopics:['Commercial inflows','Branch costs and utilities','Operating expenses','Financial records'],steps:['Open the company or outlet workspace','Choose the relevant financial record type','Add an entry and review the updated records']},
  {emoji:'👥',title:'Salary & Compensation',shot:'fintarg-compensation',desc:'Manage the supported business salary and compensation information.',subtopics:['Compensation records','Salary management','Branch-related compensation'],steps:['Open the required company branch','Choose its salary and compensation area','Add or review the supported record']},
  {emoji:'🎯',title:'Business Goals & Targets',shot:'fintarg-business-goals',desc:'Manage enterprise and branch financial goals.',subtopics:['Business financial goals','Branch targets','Goal contributions','Progress tracking'],steps:['Open the business goal tools','Choose the company or branch scope','Create a target and track its progress']},
  {emoji:'📑',title:'Commercial Contracts',shot:'fintarg-contracts',desc:'Organize supported commercial agreements and associated documents.',subtopics:['Agreement records','Commercial contracts','Associated documents'],steps:['Open Advanced and select Agreements','Create an agreement with its details','Attach or review associated documents']},
 ]},
 {id:'both',emoji:'💼',name:'Job + Business',intro:'Salary and business responsibilities managed within one Fintarg account.',modules:[
  {emoji:'📊',title:'Consolidated Financial Dashboard',shot:'fintarg-consolidated',desc:'Review personal and business financial activity within one workspace.',subtopics:['Personal position','Salary stream','Business activity','Consolidated overview'],steps:['Choose Both as the workspace mode','Complete salary and business information','Review the dashboard and scoped financial views']},
  {emoji:'📚',title:'Combined Financial Ledger',shot:'fintarg-combined-ledger',desc:'Explore consolidated, salary, and business financial streams.',subtopics:['Personal ledger','Salary income','Business records','Supported scopes'],steps:['Open Financial','Select the required ledger area','Review records for the relevant responsibility']},
  {emoji:'📈',title:'Cashflow Forecasting',shot:'fintarg-cashflow',desc:'Review available cashflow projections based on recorded financial information.',subtopics:['Cash position','Projected inflows','Projected outflows','Upcoming commitments'],steps:['Open Analysis & Intel','Choose Forecast','Review the projected cashflow indicators']},
  {emoji:'📉',title:'Financial Analysis',shot:'fintarg-analysis',desc:'Explore the four implemented analysis views across supported scopes.',subtopics:['Overview','Spending','Forecast','Goals & Debt'],steps:['Open Analysis & Intel','Choose an analysis view and supported scope','Review its charts and indicators']},
  {emoji:'💰',title:'Financial Health',shot:'fintarg-financial-health',desc:'Understand your financial position and supported health indicators.',subtopics:['Net position','Financial commitments','Spending pace','Health indicators'],steps:['Open Analysis & Intel','Choose the financial health view','Review the available indicators and explanations']},
  {emoji:'🏥',title:'Medical Vault',shot:'fintarg-medical',desc:'Organize supported medical expenses, documents, and appointment reminders.',subtopics:['Medical expense records','Medical documents','Appointment reminders'],steps:['Open Advanced and choose Medical','Add an expense, document, or appointment','Review the saved medical record']},
  {emoji:'📝',title:'Formal Letters',shot:'fintarg-letters',desc:'Create and manage personal or registered enterprise letters.',subtopics:['Personal letters','Registered enterprise letters','Letter management','Printing supported letters'],steps:['Open Advanced and choose Letters','Create or edit a supported letter','Preview and print the completed letter']},
  {emoji:'🛠️',title:'Advanced Hub',shot:'fintarg-advanced',desc:'Access business, branch, salary, agreement, and company tools.',subtopics:['Business and branch workspaces','Salary and payday tools','Agreements','Companies'],steps:['Open Advanced','Choose the required workspace or tool','Create or manage its supported records']},
  {emoji:'⚙️',title:'Settings & Account Management',shot:'fintarg-settings',desc:'Manage account information, preferences, contacts, reminders, and security.',subtopics:['Profile information','Appearance preferences','Emergency and trusted contacts','Scheduled reminders','Account security and sessions'],steps:['Open Settings','Choose the account setting category','Review or save the supported preferences']},
 ]},
];

export const VIDEOS = [
 {emoji:'🚀',title:'Getting Started with Fintarg',file:'fintarg-getting-started.mp4',youtube:'',steps:['Open the Fintarg welcome page','Create an account or sign in','Choose the workspace matching your financial life']},
 {emoji:'💰',title:'Recording Income and Expenses',file:'fintarg-income-expenses.mp4',youtube:'',steps:['Open Financial','Choose Income or Expenses','Add the record and review the updated history']},
 {emoji:'🎯',title:'Creating Financial Goals',file:'fintarg-financial-goals.mp4',youtube:'',steps:['Open Financial Goals','Create a goal and enter its target','Add contributions and monitor progress']},
 {emoji:'📉',title:'Understanding Financial Analysis',file:'fintarg-financial-analysis.mp4',youtube:'',steps:['Open Analysis & Intel','Choose Overview, Spending, Forecast, or Goals & Debt','Review the available indicators']},
];

export const PLANS = [
 {id:'personal',emoji:'🌱',name:'Personal & Salary',lkr:null,usd:null,for:'Pricing pending confirmation',features:['Financial dashboard','Personal ledger','Salary & payday','Financial goals']},
 {id:'business',emoji:'🚀',name:'Business',lkr:null,usd:null,for:'Pricing pending confirmation',popular:true,features:['Company workspace','Outlets & sales','Business finances','Commercial contracts']},
 {id:'both',emoji:'💎',name:'Job + Business',lkr:null,usd:null,for:'Pricing pending confirmation',features:['Personal and business records','Cashflow forecasting','Financial analysis','Shared advanced tools']},
 {id:'custom',emoji:'🏢',name:'Workspace Guidance',lkr:null,usd:null,for:'Contact for confirmed information',features:['Workspace selection guidance','Verified product information','Official pricing when approved','Demo request']},
];
export const COMPARE = [['Financial dashboard',true,true,true,'Confirm'],['Income and expense records',true,true,true,'Confirm'],['Salary & payday',true,false,true,'Confirm'],['Business workspace',false,true,true,'Confirm'],['Financial analysis',true,true,true,'Confirm'],['Advanced tools',true,true,true,'Confirm'],['Official price','Pending','Pending','Pending','Pending']];

export const TESTIMONIALS = [
 {name:'Customer story pending',shop:'Awaiting approved Fintarg feedback',rating:0,text:'Verified customer feedback will be published here after approval.'},
 {name:'Customer story pending',shop:'Awaiting approved Fintarg feedback',rating:0,text:'This testimonial slot is reserved for an authentic Fintarg customer story.'},
 {name:'Customer story pending',shop:'Awaiting approved Fintarg feedback',rating:0,text:'No customer identity, rating, or endorsement is published without verification.'},
];
export const VOICE_VIDEOS = [
 {name:'Customer video pending',shop:'Approved video required',file:'fintarg-customer-voice-1.mp4',youtube:''},
 {name:'Customer video pending',shop:'Approved video required',file:'fintarg-customer-voice-2.mp4',youtube:''},
 {name:'Customer video pending',shop:'Approved video required',file:'fintarg-customer-voice-3.mp4',youtube:''},
];
export const WHY_US = [
 ['🇱🇰','Built for Sri Lanka','Financial tools designed around Sri Lankan currency and local financial requirements.'],['🔗','One Connected Workspace','Manage personal finances, salary, business records, and financial goals in one place.'],['📊','Financial Clarity','Understand income, spending, financial commitments, and your current financial position.'],['📈','Cashflow Planning','Review available forecasts and prepare for upcoming financial responsibilities.'],['🎯','Goal-Oriented Management','Set savings targets and track progress toward financial goals.'],['💼','Personal and Business Flexibility','Choose Salary, Business, or Both according to your responsibilities.'],['📁','Organized Financial Records','Manage supported accounts, documents, formal letters, and medical records.'],['📱','Responsive Web Experience','Access Fintarg through desktop, tablet, and mobile browsers.'],
];
export const GALLERY = [
 {file:'fintarg-welcome.png',type:'system',label:'Welcome / Sign In'},{file:'fintarg-dashboard.png',type:'system',label:'Financial Dashboard'},{file:'fintarg-accounts.png',type:'system',label:'Accounts & Cards'},{file:'fintarg-history.png',type:'system',label:'History Ledger'},{file:'fintarg-analysis.png',type:'system',label:'Financial Analysis'},{file:'fintarg-business.png',type:'shop',label:'Business Workspace'},{file:'fintarg-medical.png',type:'shop',label:'Medical Vault'},{file:'fintarg-settings.png',type:'shop',label:'Settings & Account Management'},
];
export const APP_SCREEN_SLOTS = [
 ['fintarg-sign-in','pc'],
 ['fintarg-create-account','pc'],
 ['fintarg-create-account','tab'],
];
export const STACK = [
 {group:'Frontend',items:[['⚛','React 19'],['▲','Next.js 15'],['TS','TypeScript'],['◈','Tailwind CSS 4']]},{group:'Backend',items:[['⬢','Node.js'],['EX','Express.js'],['●','MongoDB'],['M','Mongoose']]},{group:'Services & Security',items:[['◆','JWT Auth'],['Z','Zod'],['H','Helmet'],['P','Pino']]},{group:'Hosting & Development',items:[['▲','Vercel'],['P','Playwright'],['V','Vitest'],['↔','REST API']]},
];
export const RAXWO = { about:'Fintarg is a personal and business financial management platform designed for Sri Lankan individuals, salaried professionals, entrepreneurs, and business owners. It brings financial tracking, cashflow analysis, savings planning, salary management, business operations, and everyday financial tools into one connected digital workspace. Fintarg is a brand of Raxwo (Pvt) Ltd.', values:[['🎯','Product Purpose','Simplify everyday financial management through accessible digital tools.'],['👀','Product Direction','Make organized and informed financial management more accessible.'],['💡','Product Focus','Practical tools designed around real personal and business financial needs.']], websites:[{name:'Fintarg — Official Application',url:'https://fintarg-official.vercel.app/',images:['fintarg-app-1.png','fintarg-app-2.png','fintarg-app-3.png']},{name:'Raxwo (Pvt) Ltd',url:'https://raxwo.lk/',images:['raxwo-1.png','raxwo-2.png','raxwo-3.png']}] };
