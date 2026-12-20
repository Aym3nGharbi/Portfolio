export const credentials = [
  {id:'sc200', title:'Microsoft Certified: Security Operations Analyst Associate', issuer:'Microsoft', kind:'Professional certification', issued:'2026-10-11', date:'11 October 2026', image:'microsoft.svg', href:'https://learn.microsoft.com/en-us/users/aymenghaebi-8184/credentials/8b96fe119cb6f1c7', scope:'Security operations, incident response and threat investigation'},
  {id:'devnet', title:'DevNet Associate', issuer:'Cisco Networking Academy', kind:'Course credential', issued:'2026-12-07', date:'7 December 2026', image:'devnet.png', href:'https://www.credly.com/badges/a0dd6487-38ea-48de-9491-6ed0b05f9c47/public_url', scope:'Network APIs, software development and automation'},
  {id:'srwe', title:'CCNA: Switching, Routing, and Wireless Essentials', issuer:'Cisco Networking Academy', kind:'Course credential', issued:'2026-05-22', date:'22 May 2026', image:'srwe.png', href:'https://www.credly.com/badges/90685e40-1aa6-4b7e-82e4-edffe37c26d7/public_url', scope:'Switching, routing and wireless LAN fundamentals'},
  {id:'itn', title:'CCNA: Introduction to Networks', issuer:'Cisco Networking Academy', kind:'Course credential', issued:'2025-06-02', date:'2 June 2025', image:'itn.png', href:'https://www.credly.com/badges/7c03c1b6-bf8d-4311-91f7-f569ea4a2c0e/public_url', scope:'IP addressing, Ethernet and network fundamentals'},
];

export const education = [
  {school:'ENET’Com Sfax', program:'Telecommunications Engineering · Cybersecurity specialization', period:'2024 – Present'},
  {school:'Faculty of Sciences of Monastir', program:'Preparatory cycle in Physics and Chemistry', period:'2020 – 2023'},
];
export const volunteering = [
  'Active member, Google Developer Student Clubs at ENET’Com. Participated in a 24-hour CTF hackathon.',
  'Active member, IEEE Student Branch at ENET’Com.',
];
export const languages = ['Arabic · Native','English · B2','French · B2'];

export const capabilities = [
  {name:'Security Operations', details:'Correlate alerts, qualify incidents, preserve evidence and oversee recovery.', skills:['Wazuh','Sysmon','SIEM triage','Incident coordination','Evidence integrity'], work:['wazuh-soc','alertgraph'], credentials:['sc200']},
  {name:'Identity & Access Management',details:'Evaluate effective protection and validate identity at cloud and infrastructure access boundaries.',skills:['Entra ID','Conditional Access','MFA','PIM','Microsoft Graph','Kerberos'],work:['caeea','azure-zero-trust','hadoop-kerberos-security'],credentials:[]},
  {name:'Cloud & Infrastructure Security',details:'Design layered controls and document their validation in Azure and isolated Hadoop environments.',skills:['Azure WAF','Azure Firewall','NSGs','VPN','Key Vault','HDFS hardening'],work:['azure-zero-trust','hadoop-kerberos-security'],credentials:[]},
  {name:'AI & Security Research',details:'Evaluate models against explicit metrics and trace predictions to their source observations.',skills:['Python','scikit-learn','XGBoost','Graph reconstruction','Experimental design'],work:['alertgraph','ids-ai'],credentials:[]},
  {name:'Application Security',details:'Review application behavior, validate observations and document control limitations.',skills:['HTTP analysis','Web proxy tooling','Evidence review','WAF policy'],work:['ai-assisted-security','azure-zero-trust'],credentials:[]},
  {name:'Cryptography',details:'Test block-cipher behavior and explain the boundary between functional tests and secure deployment.',skills:['AES-128','CBC','PKCS#7','Known-answer tests'],work:['aes-crypto'],credentials:[]},
  {name:'Software Engineering',details:'Integrate a full-stack feature into an existing architecture and validate contract permissions.',skills:['Angular','C#','.NET','CQRS','Solidity','Hardhat'],work:['parcel-content','antiquechain'],credentials:['devnet']},
  {name:'DevSecOps & Automation',details:'Version infrastructure, separate provisioning from delivery and automate repeatable verification.',skills:['Terraform','GitHub Actions','PowerShell 7','Docker','Podman','Automated testing'],work:['azure-zero-trust','caeea','hadoop-kerberos-security'],credentials:['devnet']},
  {name:'Networks & Telecommunications',details:'Explore segmented networks, flow classification and mobile-network quality indicators.',skills:['4G/5G','QoS','IP addressing','Routing and switching','Network segmentation'],work:['mobile-network-monitoring','ids-ai','azure-zero-trust'],credentials:['itn','srwe']},
];
