export type RoleGroup = { heading: string; items: string[] };

export type Vacancy = {
  slug: string;
  title: string;
  unit: string;
  department?: string;
  location: string;
  type: string;
  level: string;
  qualification: string;
  summary: string;
  purpose: string;
  responsibilities: RoleGroup[];
  qualifications: string[];
  skills: string[];
  certifications: string[];
  behaviours: string[];
  offers?: string[];
};

/**
 * Roles are transcribed from the recruitment profiles held in
 * `docs/Recruitment/`. Wording follows the company's own profiles; only
 * spelling is normalised to British English. Performance (KPI) tables in those
 * profiles are internal management instruments and are not published here.
 */

export const academy = {
  name: "Focus Group Academy",
  about:
    "Focus Group Academy is an initiative of Focus Group Limited designed to identify, train and develop young graduates into skilled professionals in the Information and Communications Technology industry.",
  seeking:
    "We are seeking passionate, intelligent and enthusiastic Computer Science graduates who are interested in building careers in Remote Monitoring Systems (RMS) and Network Engineering.",
  path:
    "Successful candidates will undergo structured technical training, practical learning, mentorship and hands-on exposure to real-world ICT projects.",
  offers: [
    "Structured technical training and professional development.",
    "Practical, hands-on experience.",
    "Mentorship from experienced ICT professionals.",
    "Exposure to real-life customer projects and technical operations.",
    "Opportunity to demonstrate competence through assessments and practical assignments.",
    "Potential employment opportunity with Focus Group Limited upon successful completion of the programme and meeting the organisation's requirements.",
  ],
  application:
    "Submit your updated CV, clearly indicating your preferred area of interest (RMS or Network Engineering).",
};

export const vacancies: Vacancy[] = [
  {
    slug: "graduate-trainee-rms",
    title: "Graduate Trainee — RMS",
    unit: "Focus Group Academy",
    department: "Technical",
    location: "Lagos / Port Harcourt",
    type: "Graduate Trainee Programme",
    level: "Graduate · limited work experience welcome",
    qualification: "B.Sc. Computer Science or a related discipline",
    summary:
      "Structured training in the deployment, configuration, monitoring and maintenance of Remote Monitoring Systems and related ICT infrastructure.",
    purpose:
      "You will receive training in the deployment, configuration, monitoring and maintenance of Remote Monitoring Systems and related ICT infrastructure.",
    responsibilities: [
      {
        heading: "Key learning areas and responsibilities",
        items: [
          "Understand the fundamentals of Remote Monitoring Systems (RMS).",
          "Assist in the installation, configuration and maintenance of RMS solutions.",
          "Learn system monitoring, fault detection and troubleshooting.",
          "Monitor network devices, servers and other connected infrastructure.",
          "Assist with system performance reporting and documentation.",
          "Understand basic server administration and IT infrastructure management.",
          "Support technical teams in deploying and maintaining monitoring solutions.",
          "Learn how to identify, investigate and escalate system incidents.",
        ],
      },
    ],
    qualifications: [
      "Bachelor's degree in Computer Science, Computer Engineering, Information Technology or a related discipline.",
      "Recent graduate, or limited work experience — you are encouraged to apply.",
      "Demonstrable interest in Remote Monitoring Systems.",
      "Strong willingness to learn and develop technical competencies.",
      "Ability to work independently and collaboratively.",
      "Good interpersonal and communication skills.",
      "Disciplined, proactive and result-oriented.",
    ],
    skills: [
      "Basic understanding of computer systems and IT infrastructure.",
      "Interest in system administration and remote monitoring technologies.",
      "Basic knowledge of networking concepts.",
      "Analytical and problem-solving abilities.",
      "Willingness to learn new technologies.",
      "Good communication and documentation skills.",
    ],
    certifications: [
      "CCNA or other networking certifications.",
      "CompTIA Network+.",
      "Basic Linux or Windows Server knowledge.",
      "Experience with networking tools or monitoring platforms.",
      "Basic knowledge of virtualisation and cloud technologies.",
      "Personal IT projects, internships or relevant technical training.",
    ],
    behaviours: [
      "Willingness to learn and be trained.",
      "Attention to detail.",
      "Team collaboration.",
      "Initiative and accountability.",
    ],
    offers: academy.offers,
  },
  {
    slug: "graduate-trainee-network-engineering",
    title: "Graduate Trainee — Network Engineering",
    unit: "Focus Group Academy",
    department: "Technical",
    location: "Lagos / Port Harcourt",
    type: "Graduate Trainee Programme",
    level: "Graduate · limited work experience welcome",
    qualification: "B.Sc. Computer Science or a related discipline",
    summary:
      "Practical training in computer networking, network infrastructure deployment, configuration, monitoring and troubleshooting.",
    purpose:
      "You will receive practical training in computer networking, network infrastructure deployment, configuration, monitoring and troubleshooting.",
    responsibilities: [
      {
        heading: "Key learning areas and responsibilities",
        items: [
          "Understand networking fundamentals, including LAN, WAN, TCP/IP and network protocols.",
          "Assist in configuring and maintaining routers, switches and access points.",
          "Learn network installation, testing and troubleshooting.",
          "Understand IP addressing, subnetting, DNS and DHCP.",
          "Assist in monitoring network performance and connectivity.",
          "Learn firewall configuration and basic network security.",
          "Support network infrastructure deployment and maintenance.",
          "Prepare technical reports and network documentation.",
          "Participate in onsite technical assignments and infrastructure support.",
        ],
      },
    ],
    qualifications: [
      "Bachelor's degree in Computer Science, Computer Engineering, Information Technology or a related discipline.",
      "Recent graduate, or limited work experience — you are encouraged to apply.",
      "Demonstrable interest in Network Engineering.",
      "Strong willingness to learn and develop technical competencies.",
      "Ability to work independently and collaboratively.",
      "Good interpersonal and communication skills.",
      "Disciplined, proactive and result-oriented.",
    ],
    skills: [
      "Basic knowledge of computer networking.",
      "Familiarity with computer hardware and operating systems.",
      "Interest in network infrastructure and cybersecurity.",
      "Strong analytical and troubleshooting abilities.",
      "Good communication and teamwork skills.",
      "Willingness to undertake practical and field-based assignments.",
    ],
    certifications: [
      "CCNA or other networking certifications.",
      "CompTIA Network+.",
      "Basic Linux or Windows Server knowledge.",
      "Experience with networking tools or monitoring platforms.",
      "Basic knowledge of virtualisation and cloud technologies.",
      "Personal IT projects, internships or relevant technical training.",
    ],
    behaviours: [
      "Willingness to learn and be trained.",
      "Attention to detail.",
      "Team collaboration.",
      "Initiative and accountability.",
    ],
    offers: academy.offers,
  },
  {
    slug: "network-engineer",
    title: "Network Engineer",
    unit: "Focus Group Limited",
    department: "Technical Department",
    location: "Nigeria",
    type: "Full-time",
    level: "2–4 years' relevant experience",
    qualification:
      "Bachelor's degree, HND or equivalent in Computer Science, Computer Engineering, Electrical/Electronic Engineering, IT or a related field",
    summary:
      "Design, implement, manage, maintain and troubleshoot the network infrastructure behind our internal systems, client environments and business operations.",
    purpose:
      "You will be responsible for designing, implementing, managing, maintaining and troubleshooting the organisation's network infrastructure to ensure secure, stable, efficient and uninterrupted connectivity across internal systems, client environments and business operations. The role supports network deployment, infrastructure security, performance monitoring, technical support and the delivery of network-related projects.",
    responsibilities: [
      {
        heading: "Network design, deployment and infrastructure",
        items: [
          "Design, deploy, configure and maintain LAN, WAN, WLAN and other network infrastructure.",
          "Install, configure and manage routers, switches, firewalls, wireless access points and network devices.",
          "Implement network solutions for clients and internal business operations.",
          "Conduct network assessments, site surveys and infrastructure audits.",
          "Support network expansion, upgrades, migrations and new infrastructure deployments.",
          "Ensure proper network cabling, connectivity, configurations and infrastructure documentation.",
        ],
      },
      {
        heading: "Network monitoring and troubleshooting",
        items: [
          "Monitor network performance, availability, bandwidth utilisation and connectivity.",
          "Identify, diagnose and resolve network faults, outages and performance-related issues.",
          "Troubleshoot connectivity problems involving routers, switches, firewalls, servers, wireless systems and end-user devices.",
          "Implement preventive maintenance to minimise network downtime.",
          "Escalate complex technical issues where necessary and ensure timely resolution.",
          "Maintain incident logs and prepare reports on network faults, root causes and resolutions.",
        ],
      },
      {
        heading: "Network security and infrastructure protection",
        items: [
          "Implement and maintain network security measures, including firewalls, access controls, VPNs and network segmentation.",
          "Monitor network infrastructure for security vulnerabilities, suspicious activities and potential threats.",
          "Configure secure remote access and connectivity solutions.",
          "Support vulnerability assessments, security updates and infrastructure hardening.",
          "Ensure compliance with organisational IT security policies and applicable security standards.",
          "Collaborate with other technical teams to address security incidents and network risks.",
        ],
      },
      {
        heading: "Client support and technical service delivery",
        items: [
          "Provide technical support for network-related issues affecting clients and internal users.",
          "Participate in client deployment, installation, configuration and troubleshooting activities.",
          "Ensure timely delivery of assigned network projects and technical tasks.",
          "Communicate technical issues, resolutions and recommendations to clients and relevant stakeholders.",
          "Provide technical guidance and support to junior engineers, technicians and other team members where required.",
          "Ensure customer satisfaction through professional service delivery and timely resolution of technical issues.",
        ],
      },
      {
        heading: "Documentation and reporting",
        items: [
          "Maintain accurate network diagrams, configurations, IP address records and infrastructure documentation.",
          "Prepare technical reports on installations, maintenance, troubleshooting, network performance and project execution.",
          "Document network changes, incidents, solutions and preventive maintenance activities.",
          "Maintain records of network equipment, inventory, warranties and configurations.",
          "Provide recommendations for infrastructure improvement, upgrades and network optimisation.",
        ],
      },
      {
        heading: "Project execution and collaboration",
        items: [
          "Work with the Technical, Service Desk, Presales, Project Management and other relevant teams to deliver network infrastructure projects.",
          "Participate in project planning, implementation, testing, commissioning and handover.",
          "Ensure assigned projects are delivered within agreed timelines, specifications and quality standards.",
          "Support presales activities by providing technical input, solution design, feasibility assessments and bill of materials where required.",
          "Stay updated on emerging networking technologies, industry standards and best practices.",
        ],
      },
    ],
    qualifications: [
      "Bachelor's degree, HND or equivalent in Computer Science, Computer Engineering, Electrical/Electronic Engineering, Information Technology or a related field.",
      "Minimum of 2–4 years of relevant experience in network engineering, network administration or IT infrastructure.",
      "Practical experience configuring and managing routers, switches, firewalls and wireless network infrastructure.",
      "Experience in network installation, troubleshooting, maintenance and infrastructure deployment.",
    ],
    skills: [
      "Strong understanding of TCP/IP, DNS, DHCP, VLANs, subnetting, routing and switching.",
      "Practical knowledge of LAN, WAN, WLAN and VPN technologies.",
      "Experience with firewall configuration and network security.",
      "Familiarity with network monitoring tools and troubleshooting utilities.",
      "Knowledge of Cisco, MikroTik, Fortinet, Ubiquiti, Aruba or other relevant networking technologies.",
      "Understanding of fibre optics, structured cabling and network connectivity.",
      "Familiarity with network documentation, configuration management and IT service management.",
      "Basic understanding of server infrastructure, virtualisation and cloud networking is an advantage.",
    ],
    certifications: [
      "Cisco CCNA / CCNP.",
      "CompTIA Network+.",
      "Fortinet NSE / FCP Network Security.",
      "MikroTik MTCNA / MTCRE.",
      "Aruba networking certifications.",
      "Other relevant networking and infrastructure certifications.",
    ],
    behaviours: [
      "Analytical and problem-solving ability.",
      "Attention to detail and technical accuracy.",
      "Strong communication and interpersonal skills.",
      "Customer service orientation.",
      "Team collaboration.",
      "Initiative and accountability.",
      "Ability to work under pressure and meet deadlines.",
      "Willingness to work onsite, travel to client locations and participate in project deployment as required.",
    ],
  },
  {
    slug: "quality-manager",
    title: "Quality Manager",
    unit: "Focus Group Limited",
    department: "Quality Management / Corporate Services",
    location: "Lagos",
    type: "Full-time",
    level: "4–6 years' relevant experience",
    qualification:
      "Bachelor's degree in Quality Management, Industrial Engineering, Business Administration, Sciences, Engineering or a related discipline",
    summary:
      "Develop, implement, maintain and continually improve our Quality Management System in line with ISO 9001:2015 and other applicable standards.",
    purpose:
      "You will be responsible for developing, implementing, maintaining and continually improving the organisation's Quality Management System (QMS) in line with ISO 9001:2015 requirements and other applicable standards. The role ensures that business processes, products and services consistently meet established quality standards, regulatory requirements and customer expectations, and drives a culture of quality, process compliance, operational excellence and continual improvement across the organisation.",
    responsibilities: [
      {
        heading: "Quality Management System (QMS)",
        items: [
          "Develop, implement and maintain the organisation's Quality Management System in line with ISO 9001:2015.",
          "Ensure that organisational processes, policies and procedures comply with established quality standards.",
          "Review and update quality manuals, policies, procedures, work instructions and process documentation.",
          "Coordinate the implementation of quality objectives across departments.",
          "Ensure proper control, storage, accessibility and revision of organisational documents and records.",
        ],
      },
      {
        heading: "ISO certification and compliance",
        items: [
          "Coordinate ISO certification, surveillance and recertification audits.",
          "Ensure the organisation maintains compliance with ISO 9001:2015 requirements.",
          "Liaise with certification bodies, external auditors and relevant regulatory agencies.",
          "Monitor changes in ISO standards and recommend necessary adjustments to organisational processes.",
          "Ensure departments understand and comply with applicable ISO requirements.",
          "Maintain records of audit findings, corrective actions and compliance activities.",
        ],
      },
      {
        heading: "Internal and external audits",
        items: [
          "Develop and implement an annual internal audit programme.",
          "Conduct regular process and departmental audits to assess compliance and effectiveness.",
          "Coordinate external audits and ensure relevant documentation is available.",
          "Identify non-conformities, process gaps and areas requiring improvement.",
          "Prepare audit reports and follow up on corrective and preventive actions.",
          "Monitor the timely closure and effectiveness of corrective actions.",
        ],
      },
      {
        heading: "Process improvement and operational excellence",
        items: [
          "Identify opportunities to improve operational processes and service delivery.",
          "Review existing workflows and recommend measures to eliminate inefficiencies.",
          "Implement quality improvement initiatives across departments.",
          "Monitor process performance and recommend corrective measures where necessary.",
          "Promote a culture of continuous improvement and accountability.",
        ],
      },
      {
        heading: "Risk management and corrective actions",
        items: [
          "Identify and assess quality-related risks across business operations.",
          "Coordinate risk assessment and mitigation activities with departmental heads.",
          "Investigate customer complaints, service failures and process deviations.",
          "Facilitate root-cause analysis and ensure appropriate corrective actions are implemented.",
          "Monitor recurring quality issues and recommend preventive measures.",
        ],
      },
      {
        heading: "Training and quality awareness",
        items: [
          "Develop and coordinate quality management training for employees.",
          "Educate staff on ISO requirements, quality policies and standard operating procedures.",
          "Promote awareness of quality objectives and individual responsibilities.",
          "Support departmental process owners in implementing and maintaining quality standards.",
        ],
      },
      {
        heading: "Reporting and management review",
        items: [
          "Prepare periodic quality performance reports for management.",
          "Track quality objectives, audit results, non-conformities and improvement initiatives.",
          "Coordinate management review meetings and document decisions and action points.",
          "Provide recommendations to management on quality performance and system effectiveness.",
        ],
      },
    ],
    qualifications: [
      "Bachelor's degree in Quality Management, Industrial Engineering, Business Administration, Sciences, Engineering or a related discipline.",
      "A postgraduate qualification in Quality Management, Operations Management or a related field is an added advantage.",
      "Minimum of 4–6 years' relevant experience in Quality Assurance, Quality Management or QMS administration.",
      "Demonstrable experience implementing and maintaining ISO 9001:2015 Quality Management Systems.",
      "Experience coordinating internal and external ISO audits.",
      "Experience working with cross-functional teams and departmental process owners.",
    ],
    skills: [
      "Strong knowledge of ISO 9001:2015 requirements and QMS implementation.",
      "Internal and external audit management.",
      "Quality assurance and quality control.",
      "Risk assessment and root-cause analysis.",
      "Corrective and preventive action management.",
      "Process mapping and documentation.",
      "Quality performance measurement and reporting.",
      "Microsoft Office proficiency, particularly Excel, Word and PowerPoint.",
      "Ability to develop policies, SOPs, process maps and audit reports.",
    ],
    certifications: [
      "ISO 9001:2015 Lead Auditor or Internal Auditor certification.",
      "ISO 9001:2015 Quality Management System implementation training or certification.",
      "ISO 14001 Environmental Management Systems.",
      "ISO 45001 Occupational Health and Safety Management Systems.",
      "Certified Quality Management Professional (CQMP) or equivalent.",
      "Lean Six Sigma certification.",
      "Project Management certification.",
    ],
    behaviours: [
      "Strong attention to detail.",
      "Analytical and problem-solving ability.",
      "Excellent communication and report-writing skills.",
      "Strong organisational and documentation skills.",
      "Integrity, objectivity and professional judgement.",
      "Ability to influence and work with different departments.",
      "Strong follow-through and accountability.",
      "Ability to work independently and meet deadlines.",
    ],
  },
  {
    slug: "sales-executive-quira",
    title: "Sales Executive — Quira",
    unit: "Quira",
    location: "Nigeria",
    type: "Full-time",
    level: "2–3 years' relevant experience",
    qualification:
      "Bachelor's degree or HND in Education, Marketing, Business Administration, Mass Communication, Social Sciences or a related field",
    summary:
      "Drive user acquisition, revenue growth, market penetration and customer engagement for Quira, our AI-powered study app for students.",
    purpose:
      "You will drive user acquisition, revenue growth, market penetration and customer engagement for Quira, an AI-powered study app designed to help students study smarter through interactive learning, AI-generated quizzes, study plans, flashcards, lecture recording, step-by-step explanations and personalised learning support. You will promote and sell Quira to students, parents, teachers, schools, educational institutions and other relevant audiences, identifying sales opportunities, running product demonstrations, establishing partnerships, driving app subscriptions and achieving assigned sales targets.",
    responsibilities: [
      {
        heading: "Sales and business development",
        items: [
          "Develop and execute sales strategies to drive user acquisition, subscriptions and revenue growth for Quira.",
          "Identify and engage potential customers, including students, parents, teachers, schools, educational institutions and other relevant prospects.",
          "Generate leads through field marketing, cold calling, networking, social media, referrals, school visits and other sales channels.",
          "Convert prospective customers into active users and paying subscribers through effective presentations, demonstrations, follow-ups and sales closing strategies.",
          "Achieve assigned monthly, quarterly and annual sales targets.",
          "Identify new market opportunities and develop strategies to expand Quira's reach and user base.",
          "Develop and maintain a healthy sales pipeline to ensure consistent customer acquisition.",
        ],
      },
      {
        heading: "Product demonstration and educational engagement",
        items: [
          "Conduct product demonstrations to showcase Quira's features, functionalities and benefits to prospective customers.",
          "Explain how Quira supports students with studying, revision, examination preparation, understanding difficult topics and improving learning consistency.",
          "Demonstrate features such as AI-generated quizzes, flashcards, study plans, lecture recording, whiteboard lessons, written answer marking and document-based learning.",
          "Leverage teaching, tutoring or facilitation experience to explain the app's functionalities in a simple, engaging and educational manner.",
          "Conduct presentations, introductory sessions, workshops and awareness campaigns for students, parents, teachers and school administrators.",
          "Educate prospective users on how to maximise the app's features for effective learning.",
          "Support prospective users in understanding how to navigate, access and use the app.",
        ],
      },
      {
        heading: "Lead generation and user acquisition",
        items: [
          "Identify, develop and maintain a database of prospective customers, schools, student communities, teachers and educational institutions.",
          "Drive app downloads, registrations, user activation and subscription conversion.",
          "Conduct targeted outreach campaigns to students, parents, schools and other relevant audiences.",
          "Organise school visits, campus activations, educational events, promotional campaigns and student engagement activities.",
          "Develop strategies to encourage referrals, word-of-mouth promotion and community adoption.",
          "Follow up with registered users, trial users and prospects to encourage engagement, retention and paid subscriptions.",
          "Identify opportunities to acquire large numbers of users through schools, student associations, educational communities and partnerships.",
        ],
      },
      {
        heading: "School partnerships and institutional sales",
        items: [
          "Identify and engage schools, educational centres, tutorial centres, teachers and relevant institutions for potential partnerships.",
          "Present Quira's value proposition to school administrators, teachers, parents and other decision-makers.",
          "Develop strategies for institutional adoption and bulk user acquisition.",
          "Organise demonstrations, pilot sessions and introductory engagements with schools and educational institutions.",
          "Establish and maintain relationships with schools, student organisations, tutors and educational stakeholders.",
          "Follow up on institutional leads, partnership discussions and sales opportunities.",
          "Identify opportunities for collaborative educational campaigns, events and promotional initiatives.",
        ],
      },
      {
        heading: "Customer relationship management",
        items: [
          "Build and maintain strong relationships with customers, prospects, schools, students, parents and other stakeholders.",
          "Respond to enquiries, product questions, customer concerns and subscription-related enquiries.",
          "Understand customer needs and recommend relevant Quira features and subscription plans.",
          "Follow up with customers after onboarding to encourage usage, engagement and satisfaction.",
          "Identify opportunities for upselling, renewals, referrals and subscription upgrades.",
          "Collect customer feedback, suggestions and complaints and communicate relevant insights to the Product and Customer Support teams.",
        ],
      },
      {
        heading: "Marketing and market development",
        items: [
          "Support the execution of marketing campaigns, promotional activities and user acquisition initiatives.",
          "Participate in social media campaigns, campus marketing, school outreach and digital promotional activities.",
          "Identify trends in the educational technology market and recommend strategies to improve Quira's market positioning.",
          "Gather competitor information, customer insights and market feedback.",
          "Collaborate with the Marketing team to develop promotional content, campaigns and sales materials.",
          "Identify opportunities to improve awareness, adoption and market penetration of Quira.",
        ],
      },
      {
        heading: "Sales reporting and pipeline management",
        items: [
          "Maintain accurate records of prospects, leads, sales activities, customer interactions, registrations and conversions.",
          "Track app downloads, registrations, active users, subscription conversions and revenue generated where applicable.",
          "Prepare daily, weekly and monthly sales reports.",
          "Monitor sales performance against assigned targets and identify gaps requiring corrective action.",
          "Maintain records using CRM tools, spreadsheets or other approved sales management systems.",
          "Provide regular updates on sales activities, market opportunities, customer feedback, challenges and progress.",
        ],
      },
      {
        heading: "Collaboration and business support",
        items: [
          "Collaborate with Marketing, Product Development, Customer Support and other relevant teams to drive Quira's growth.",
          "Participate in sales meetings, strategy sessions, product training and performance reviews.",
          "Provide feedback on app features, user experience, customer concerns and market needs.",
          "Support customer onboarding and ensure proper handover where additional technical or customer support is required.",
          "Represent Quira professionally at educational events, exhibitions, school visits, presentations and promotional engagements.",
        ],
      },
    ],
    qualifications: [
      "Bachelor's degree or HND in Education, Marketing, Business Administration, Mass Communication, Social Sciences or a related field.",
      "Minimum of 2–3 years of relevant experience in sales, business development, marketing, customer acquisition or related roles.",
      "Teaching, tutoring, facilitation or educational training experience is required.",
      "Experience engaging students, schools, parents, educational institutions or other relevant audiences is an advantage.",
      "Proven ability to prospect, present products, follow up leads and convert customers.",
      "Experience working with sales targets and performance-driven environments.",
      "Experience promoting digital products, mobile applications, EdTech solutions or subscription-based products is an advantage.",
    ],
    skills: [
      "Strong sales, negotiation and persuasion skills.",
      "Excellent presentation and communication skills.",
      "Teaching, tutoring and facilitation skills.",
      "Ability to demonstrate digital products and mobile applications.",
      "Strong lead generation, prospecting and closing skills.",
      "Customer relationship management skills.",
      "Strong follow-up and conversion skills.",
      "Digital marketing and social media engagement skills.",
      "Proficiency in Microsoft Excel, PowerPoint and digital communication tools.",
      "Familiarity with CRM tools and sales reporting systems.",
      "Ability to engage students, teachers, parents and school administrators.",
      "Ability to explain technology and AI-powered educational tools in simple terms.",
    ],
    certifications: [
      "Sales and Marketing certifications.",
      "Teaching or instructional training certifications.",
      "Digital Marketing certifications.",
      "Customer Relationship Management certifications.",
      "Business Development certifications.",
      "Relevant EdTech, technology or product sales training.",
    ],
    behaviours: [
      "Results-oriented and target-driven.",
      "Strong interpersonal and communication skills.",
      "Confidence in product presentations and demonstrations.",
      "Initiative and proactiveness.",
      "Resilience and ability to handle rejection.",
      "Creativity and adaptability.",
      "Accountability and ownership.",
      "Customer-focused mindset.",
      "Professionalism and integrity.",
      "Strong organisational and time management skills.",
      "Passion for education, learning and technology.",
    ],
  },
  {
    slug: "sales-executive-workplacepay",
    title: "Sales Executive — WorkplacePay",
    unit: "WorkplacePay",
    location: "Nigeria",
    type: "Full-time",
    level: "2–3 years' relevant experience",
    qualification:
      "Bachelor's degree or HND in Business Administration, Marketing, Accounting, Finance, Economics, Human Resource Management or a related discipline",
    summary:
      "Drive revenue growth, customer acquisition and market penetration for WorkplacePay, our payroll management solution for businesses.",
    purpose:
      "You will drive revenue growth, customer acquisition and market penetration for WorkplacePay, a payroll management solution designed to help businesses streamline payroll processing, employee compensation administration and related payroll operations. You will identify and engage prospective businesses, SMEs, corporate organisations and other potential clients, demonstrate WorkplacePay's features and benefits, convert leads into paying customers and build sustainable customer relationships.",
    responsibilities: [
      {
        heading: "Sales and business development",
        items: [
          "Develop and execute sales strategies to drive revenue growth and customer acquisition for WorkplacePay.",
          "Identify and prospect SMEs, startups, medium-sized businesses, corporate organisations and other potential clients.",
          "Generate leads through cold calling, email marketing, networking, referrals, field visits, social media and other sales channels.",
          "Present WorkplacePay's payroll management solution to prospective clients and demonstrate its business value.",
          "Convert prospects into paying customers through effective presentations, negotiations, follow-ups and closing strategies.",
          "Achieve assigned monthly, quarterly and annual sales targets.",
          "Identify new market opportunities and develop strategies to increase WorkplacePay's market share.",
        ],
      },
      {
        heading: "Product demonstration and sales presentations",
        items: [
          "Conduct product demonstrations to showcase WorkplacePay's payroll management capabilities.",
          "Explain how the platform helps organisations simplify payroll processing, manage employee compensation and improve payroll administration.",
          "Demonstrate relevant features such as employee information management, payroll computation, payslip generation, payroll reporting and statutory deductions, where supported by the platform.",
          "Communicate the benefits of automating payroll processes compared with manual payroll administration.",
          "Present the platform to business owners, CEOs, HR Managers, Finance Managers, Accountants and other decision-makers.",
          "Understand prospective clients' payroll challenges and recommend appropriate solutions.",
          "Support prospective customers through product demonstrations, onboarding discussions and subscription decisions.",
        ],
      },
      {
        heading: "Lead generation and customer acquisition",
        items: [
          "Identify and develop a database of potential businesses and organisations that require payroll management solutions.",
          "Conduct targeted outreach to SMEs, startups and established businesses.",
          "Generate qualified leads through business networking, partnerships, referrals and digital marketing.",
          "Schedule sales meetings, product demonstrations and discovery sessions with prospective clients.",
          "Follow up consistently with prospects to improve lead conversion rates.",
          "Develop strategies to acquire businesses currently using manual payroll processes or alternative payroll solutions.",
          "Explore opportunities to acquire multiple customers through business associations, SME networks and corporate partnerships.",
        ],
      },
      {
        heading: "Client relationship management",
        items: [
          "Build and maintain relationships with existing and prospective customers.",
          "Understand clients' payroll management needs, operational challenges and business requirements.",
          "Provide accurate information on WorkplacePay's features, pricing, subscription plans and benefits.",
          "Respond promptly to customer enquiries and coordinate the resolution of sales-related concerns.",
          "Follow up with customers after subscription to support engagement and satisfaction.",
          "Identify opportunities for subscription renewals, upselling, referrals and customer retention.",
          "Maintain an updated database of customer interactions, enquiries and sales opportunities.",
        ],
      },
      {
        heading: "Market research and business development",
        items: [
          "Research the payroll management software market, competitors and emerging business needs.",
          "Identify organisations that could benefit from payroll automation.",
          "Gather market intelligence on competitor pricing, product offerings and customer preferences.",
          "Recommend strategies for improving WorkplacePay's market positioning and competitiveness.",
          "Identify potential partnerships with HR consultants, accounting firms, business associations and SME networks.",
          "Participate in business exhibitions, networking events, trade fairs and other promotional activities.",
          "Provide feedback on market trends, customer expectations and product improvement opportunities.",
        ],
      },
      {
        heading: "Sales reporting and pipeline management",
        items: [
          "Maintain accurate records of prospects, leads, sales activities, customer interactions and conversions.",
          "Track sales performance, revenue generated, subscription acquisition and pipeline progression.",
          "Prepare daily, weekly and monthly sales reports.",
          "Monitor sales performance against assigned targets and identify areas requiring improvement.",
          "Maintain accurate customer and sales records using CRM tools, spreadsheets or other approved platforms.",
          "Provide regular updates on sales activities, market opportunities, challenges and business development initiatives.",
        ],
      },
      {
        heading: "Collaboration and customer support",
        items: [
          "Collaborate with the Product Development, Technical Support, Customer Service, Marketing and other relevant teams.",
          "Work with the technical team to coordinate product demonstrations and address technical questions from prospective customers.",
          "Provide feedback on customer requirements, product functionality and potential improvements.",
          "Support customer onboarding and ensure a smooth transition from sales to implementation or customer support.",
          "Participate in product training, sales meetings, strategy sessions and performance reviews.",
          "Represent WorkplacePay professionally during client meetings, presentations and business engagements.",
        ],
      },
    ],
    qualifications: [
      "Bachelor's degree or HND in Business Administration, Marketing, Accounting, Finance, Economics, Human Resource Management or a related discipline.",
      "Minimum of 2–3 years of relevant experience in sales, business development, software sales or technology solution sales.",
      "Experience selling SaaS products, payroll solutions, HR technology, accounting software or other business management solutions is an advantage.",
      "Demonstrated experience in lead generation, client acquisition, product presentations and sales conversion.",
      "Basic understanding of payroll management, employee compensation, HR administration or financial operations.",
      "Experience engaging business owners, HR professionals, finance managers and corporate decision-makers.",
    ],
    skills: [
      "Strong understanding of sales processes and business development strategies.",
      "Good understanding of payroll management and business administration processes.",
      "Ability to demonstrate and explain software products to prospective customers.",
      "Knowledge of SaaS sales and subscription-based business models.",
      "Strong lead generation, prospecting and negotiation skills.",
      "Customer relationship management and account management skills.",
      "Proficiency in Microsoft Excel, PowerPoint and other digital business tools.",
      "Familiarity with CRM platforms and sales pipeline management tools.",
      "Strong presentation, communication and reporting skills.",
      "Ability to understand customer business needs and recommend appropriate solutions.",
    ],
    certifications: [
      "Professional Sales and Marketing certifications.",
      "Business Development certifications.",
      "Customer Relationship Management certifications.",
      "Digital Marketing certifications.",
      "HR Management or Payroll Administration certifications.",
      "Accounting or Financial Management certifications.",
    ],
    behaviours: [
      "Results-oriented and target-driven.",
      "Strong communication and interpersonal skills.",
      "Persuasive presentation and negotiation skills.",
      "Proactive lead generation and prospecting ability.",
      "Resilience and ability to handle sales objections.",
      "Strong customer relationship management.",
      "Accountability and ownership.",
      "Analytical and problem-solving skills.",
      "Professionalism and integrity.",
      "Strong organisational and time management skills.",
      "Ability to work independently and collaboratively.",
    ],
  },
];

export const vacancySlugs = vacancies.map((v) => v.slug);
