const account = 'https://github.com/Aym3nGharbi';
export const github = account;
export const linkedin = 'https://www.linkedin.com/in/gharbi-aymen/';
export const professionalEmail = 'agharbi326@gmail.com';
export const signature = 'Build. Break. Defend. Improve.';
export const professionalTitle = 'Telecommunications & Cybersecurity Engineer';
export const studentStatus = 'Final-year engineering student at ENET’Com Sfax';
export const philosophy = 'I learn by building, understand by experimenting, and improve through evidence.';

export type Evidence = {
  kind: 'Conceptual illustration' | 'Authentic capture' | 'Documented result' | 'Public documentation' | 'External demo';
  title: string;
  context: string;
  source: string;
  href?: string;
  image?: string;
  alt?: string;
};
export type Work = {
  slug: string;
  title: string;
  domain: string;
  summary: string;
  tech: string[];
  type: 'project' | 'experience' | 'additional';
  role: string;
  collaborators?: string;
  period?: string;
  organization?: string;
  repository?: string;
  demo?: string;
  research?: boolean;
  lab?: boolean;
  problem: string;
  contribution: string;
  decisions: string;
  implementation: string;
  results: string;
  limitations: string;
  lessons: string;
  evidence: Evidence[];
};

const alert = account + '/AlertGraph-Hybrid-Attack-Correlation';
const azure = account + '/Azure-ZeroTrust-Infrastructure';
const wazuh = account + '/Wazuh-SOC-Incident-Response-Lab';
const ids = account + '/IDS-AI-Intrusion-Detection';
const appsec = account + '/AI-assisted-bug-hunting-lab';
const aes = account + '/AES-CryptoProject';
const antique = account + '/AntiqueChain-DApp';
const hadoop = account + '/Hadoop-Kerberos-Security-Lab';
const hadoopVersion = hadoop + '/blob/v1.0.0';
const network = account + '/projet-reseau-mobile';
const antiqueDemo = 'https://aym3ngharbi.github.io/AntiqueChain-DApp/';

export const work: Work[] = [
  {
    slug: 'alertgraph', title: 'AlertGraph', domain: 'Detection engineering',
    summary: 'Connect scattered security alerts into explainable incident graphs, with a trace back to each source event.',
    tech: ['Python', 'JavaScript', 'scikit-learn', 'Wazuh', 'Sysmon'], type: 'project', role: 'Research contributor and public repository maintainer', collaborators: 'Collaborative academic project. Public Git history records repository attribution.', research: true, lab: true, repository: alert,
    problem: 'An alert is a local observation. An investigator must decide whether several observations describe one incident, and needs evidence to support each proposed relationship.',
    contribution: 'My work included hybrid correlation, scikit-learn experiments, Wazuh and Sysmon integration, and a web interface for inspecting correlation results. The research and implementation were collaborative.',
    decisions: 'Similarity compares observable fields such as time, entities and signatures. Causal compatibility tests whether inferred stage transitions are plausible. Each edge remains traceable to the events behind it. Ground truth stays in supervision and evaluation.',
    implementation: 'Normalize alerts, reversibly group them into meta-alerts, bound the candidate pairs, then compute similarity and stage compatibility. V1 evaluates manual and learned scores and uses predicted links to reconstruct graphs. V2 improves evidence provenance, supervision, schemas and partitioning by physical campaign.',
    results: 'V1 covers 2,655,821 alerts across eight AIT-ADS scenarios, represented by 425,777 meta-alerts. The final nested search considered 13 configurations. Its outer-fold macro F1 was 73.3%. In a separate AIT graph comparison, manual core plus ML bridges reduced incorrect edges by 75.1% relative to the initial ML-only graph.',
    limitations: 'AIT-ADS informed development. Candidate coverage limits recall, incorrect edges can merge incidents, and missing edges can fragment them. Grouping improvements were modest. The manual-only baseline performed better on the reported SOCBED graph comparison. V2 ML remains untrained.',
    lessons: 'Evaluate pair decisions and reconstructed groups separately. Keep the lineage of every edge so investigators can review its basis.',
    evidence: [
      {kind:'Conceptual illustration', title:'Synthetic investigation overview', context:'Original diagram of the V1 investigation flow. The linked repository contains the original synthetic interface capture.', source:'Portfolio illustration based on the AlertGraph public repository', image:'evidence/alertgraph-overview.svg', alt:'Synthetic alerts pass through correlation into predicted groups', href:alert+'/blob/HEAD/docs/assets/dashboard-synthetic-overview.png'},
      {kind:'Conceptual illustration', title:'Source-event traceability', context:'Original diagram showing how the interface links a display node to its source record. The linked repository contains the interface capture.', source:'Portfolio illustration based on the AlertGraph public repository', image:'evidence/alertgraph-trace.svg', alt:'A display node leads through an event reference to its source record', href:alert+'/blob/HEAD/docs/assets/dashboard-synthetic-trace.png'},
      {kind:'Public documentation', title:'V1 experimental protocol', context:'Nested scenario folds, graph reconstruction strategies and external comparisons.', source:'AlertGraph research documentation', href:alert+'/blob/HEAD/docs/experimental-protocol.md'},
      {kind:'Public documentation', title:'V2 research status', context:'Provenance, strict supervision, partitioning and training readiness.', source:'AlertGraph research documentation', href:alert+'/blob/HEAD/docs/v2-research-status.md'},
    ],
  },
  {
    slug:'azure-zero-trust', title:'Azure Zero Trust Infrastructure', domain:'Cloud security',
    summary:'Build and validate layered cloud defenses with segmented networking, identity-based administration and Terraform.',
    tech:['Azure','Terraform','Azure WAF','Entra ID','GitHub Actions','Docker'], type:'project', role:'Academic project co-author', collaborators:'Developed with Seifeddine El Abed at ENET’Com Sfax.', repository:azure, lab:true,
    problem:'The team needed an environment where it could deploy a teaching application and observe how independent application, network and identity controls worked together.',
    contribution:'I co-developed the Azure infrastructure and its Terraform automation, contributed to application delivery with GitHub Actions, and analyzed defensive test observations and WAF logs. Architecture and validation were team work.',
    decisions:'Application Gateway WAF v2 inspects HTTPS traffic. Azure Firewall governs routed network flows while NSGs restrict traffic at subnet boundaries. Point-to-Site VPN and Entra ID control administrative access. Key Vault and managed identity support certificate handling.',
    implementation:'The historical lab used Docker and Nginx on an application VM, a self-hosted delivery runner, and diagnostic logs. The current repository has seven modules: networking, firewall, VPN, VM, Application Gateway, Cosmos DB and Key Vault. The historic report describes an earlier layout with SQL and observability components. The app delivery workflow and Terraform provisioning are separate.',
    results:'Historical evidence records Terraform validation, a successful application delivery workflow, and certificate issuance. Controlled web tests observed blocking of many standard cases and prompted WAF rule tuning. Diagnostic logs supported rule-level review. The evidence describes the academic deployment.',
    limitations:'Current deployment status and effective isolation were outside this review. The report and public code represent different iterations. The controlled observations establish neither an aggregate detection rate nor production coverage.',
    lessons:'Give each control an explicit purpose and verify it independently. Preserve build, delivery and defensive validation evidence separately.',
    evidence:[
      {kind:'Conceptual illustration',title:'Historical Terraform validation',context:'Original diagram of the configuration validation step. The linked capture documents the historical academic deployment.',source:'Portfolio illustration based on the Azure Zero Trust public repository',image:'evidence/azure-terraform.svg',alt:'Terraform configuration enters validation and produces a status',href:azure+'/blob/HEAD/docs/images/terraform-validation.png'},
      {kind:'Conceptual illustration',title:'Historical application delivery',context:'Original diagram of the earlier application delivery workflow. The linked capture shows the historical run.',source:'Portfolio illustration based on the Azure Zero Trust public repository',image:'evidence/azure-delivery.svg',alt:'GitHub Actions uses a self-hosted runner and checks application health',href:azure+'/blob/HEAD/docs/images/github-actions-deployment.png'},
      {kind:'Public documentation',title:'Versioned infrastructure overview',context:'Module responsibilities, current workflow and the distinction from the academic deployment.',source:'Azure Zero Trust README',href:azure},
    ],
  },
  {
    slug:'wazuh-soc', title:'Wazuh SOC Incident Response Lab', domain:'Security operations',
    summary:'Follow a documented academic incident through SIEM detection, evidence handling, containment and recovery.',
    tech:['Wazuh','Linux','OpenSSH','UFW','SHA-256'], type:'project', role:'Incident Manager', collaborators:'Three-person team with Safa Marzouk and Oussema Ben Ahmed, covering incident management, SOC analysis and incident response.', repository:wazuh, lab:true,
    problem:'Turn correlated authentication activity into a defensible incident decision, coordinate action and define the evidence required for recovery.',
    contribution:'I coordinated the team, qualified and prioritized INC-001, decided escalation, tracked response actions and oversaw recovery validation. Alert analysis and technical intervention were shared with the SOC Analyst and Incident Responder.',
    decisions:'Correlate SIEM and authentication logs before classifying the incident. Preserve evidence and verify SHA-256 integrity. Record technical recovery separately from the formal close decision and post-remediation monitoring.',
    implementation:'Wazuh collected telemetry from an Ubuntu system running OpenSSH. The team examined authentication records, restricted SSH access, reset the test credential, hardened the service and then verified legitimate administration and telemetry.',
    results:'INC-001 was classified P3, Moderate. First detection was about 40.8 seconds after the controlled start. The documented milestones place containment verification about 34 minutes after first detection and technical recovery about 44 minutes after first detection.',
    limitations:'The timings describe one controlled incident on 29 November 2026. The report records recovery to the minute. Formal closure and approval of governance drafts were pending in the exercise.',
    lessons:'Record which checks support the recovery decision. Keep the ticket open until the post-remediation monitoring requirement has been satisfied.',
    evidence:[
      {kind:'Conceptual illustration',title:'Evidence integrity verification',context:'Original diagram of the verification flow. The linked capture documents integrity checks for two protected evidence files.',source:'Portfolio illustration based on the Wazuh SOC lab public repository',image:'evidence/wazuh-integrity.svg',alt:'Evidence files are hashed with SHA-256 and compared for integrity',href:wazuh+'/blob/HEAD/assets/evidence-validation.png'},
      {kind:'Public documentation',title:'INC-001 response record',context:'Public timeline, team roles and recorded conditions for formal closure.',source:'Wazuh SOC lab README',href:wazuh+'#incident-timeline'},
    ],
  },
  {
    slug:'ids-ai', title:'IDS-AI', domain:'Applied security research',
    summary:'Compare intrusion-detection classifiers and show how class imbalance changes the interpretation of accuracy.',
    tech:['Python','Jupyter','scikit-learn','XGBoost','pandas'], type:'project', role:'Academic project contributor', collaborators:'Developed with Safa Marzouk at ENET’Com Sfax.', repository:ids, research:true,
    problem:'High aggregate accuracy can conceal poor performance on rare traffic subtypes. The study compares two classifiers across an imbalanced flow dataset.',
    contribution:'I present the project’s saved notebook evaluation and the decisions documented in the public repository, including preprocessing, class support and model comparison.',
    decisions:'Use a stratified 80/20 split and fit feature transformations only on the training partition. Compare accuracy and macro F1 because they weight the influence of the classes differently.',
    implementation:'Load TII-SSRC-23 flow features, remove identifiers and ports, round values, deduplicate rows and encode traffic subtype. Fit imputation, scaling and protocol encoding on training data. Train Random Forest and XGBoost on the same feature design.',
    results:'The saved split has 5,801,723 training and 1,450,431 test rows. XGBoost recorded 99.79% accuracy and 90.18% macro F1. Random Forest recorded 99.73% accuracy and 93.30% macro F1.',
    limitations:'The random flow split can share capture characteristics across partitions, and the same split was used for model comparison. Rare groups have limited support. There is no external or capture-separated final evaluation.',
    lessons:'Report class support and macro metrics. A capture-separated final holdout would give stronger evidence of transfer.',
    evidence:[
      {kind:'Public documentation',title:'Saved experimental results',context:'Dataset counts, preprocessing sequence, model results and limitations.',source:'IDS-AI README',href:ids+'#experimental-results'},
      {kind:'Conceptual illustration',title:'Historical model comparison',context:'Original diagram of the evaluation flow. The linked academic figure shows accuracy, aggregate F1 and per-class F1. Its aggregate axis starts at 85%. The interactive comparison uses a zero baseline.',source:'Portfolio illustration based on the IDS-AI public repository',image:'evidence/ids-comparison.svg',alt:'Held-out data is used to score two models and compare accuracy and macro F1',href:ids+'/blob/HEAD/assets/figures/comparaison_modeles.png'},
    ],
  },
  {
    slug:'ai-assisted-security', title:'AI-Assisted Security Lab', domain:'Application security',
    summary:'Explore how AI can organize application-security observations under human supervision and evidence review.',
    tech:['OpenCode','Burp Suite','MCP','HTTP'], type:'project', role:'Personal learning project', repository:appsec, lab:true,
    problem:'AI-generated suggestions can sound confident while missing application context. The lab explores how to review those suggestions as part of an authorized learning workflow.',
    contribution:'I documented the learning environment, the role of HTTP traffic review and the checks a human reviewer uses before accepting an observation.',
    decisions:'The researcher defines scope and stopping conditions. AI helps organize observations and formulate questions. Human review owns verification, documentation and conclusions.',
    implementation:'The documented setup explores OpenCode, a web proxy and Model Context Protocol. The portfolio illustrates a four-stage review process with a synthetic observation and a separate evidence decision.',
    results:'The deliverables are setup and methodology notes, evidence considerations and lessons learned from the workflow.',
    limitations:'The project records no verified vulnerability findings, detection benchmark or performance claim. Prompt instructions alone cannot enforce scope.',
    lessons:'Keep observations, hypotheses and conclusions distinct. Review evidence in the context of normal application behavior.',
    evidence:[
      {kind:'Public documentation',title:'Human-supervised learning workflow',context:'Project overview, documentation and role of human verification.',source:'AI-Assisted Security Lab README',href:appsec+'#role-of-artificial-intelligence'},
    ],
  },
  {
    slug:'aes-crypto', title:'AES Crypto Project', domain:'Cryptography',
    summary:'Trace AES-128-CBC block processing in C and compare the results with published test vectors.',
    tech:['C','AES-128','CBC','PKCS#7'], type:'project', role:'Educational implementation and testing', repository:aes, lab:true,
    problem:'Make block processing and padding visible in a small C exercise, and check that the output agrees with known vectors.',
    contribution:'The public project organizes three C exercises and documents functional tests for encryption, decryption, padding and CLI behavior. The bundled AES component retains its upstream attribution.',
    decisions:'Use published vectors to check independent expected values. Measure functional correctness separately from implementation security.',
    implementation:'The AES exercise pads text to a 16-byte boundary, processes AES-128 in CBC mode, decrypts the result and checks the padding. The repository also includes Caesar cipher and frequency-analysis exercises.',
    results:'The project records passes for FIPS 197 and SP 800-38A vectors, padding round trips and invalid-padding cases. The visual uses the published two-block CBC example.',
    limitations:'The educational CLI uses a fixed example key and IV. It provides no authenticated encryption and has no side-channel assessment. The results describe targeted functional tests.',
    lessons:'Known-answer tests check specific semantics. Secure use also depends on authentication, key handling, implementation properties and the threat model.',
    evidence:[
      {kind:'Documented result',title:'Functional test matrix',context:'Recorded NIST vector, padding and CLI checks with scope documented alongside the results.',source:'AES Crypto Project README',href:aes+'#tests'},
      {kind:'Public documentation',title:'NIST SP 800-38A',context:'CBC-AES128 vectors are published in Appendix F.2.1.',source:'National Institute of Standards and Technology',href:'https://doi.org/10.6028/NIST.SP.800-38A'},
    ],
  },
  {
    slug:'antiquechain', title:'AntiqueChain', domain:'Software engineering',
    summary:'Record declared ownership history in an Ethereum registry with explicit expert and owner permissions.',
    tech:['Ethereum','Solidity','Hardhat','Ethers.js','Vite'], type:'project', role:'Academic project co-author', collaborators:'Developed with Safa Marzouk.', repository:antique, demo:antiqueDemo,
    problem:'An ownership registry needs a durable history of who declared an object and which authorized actor changed its recorded ownership.',
    contribution:'I co-authored the educational DApp. The project’s documented deliverables include a Solidity registry, browser catalogue and local contract tests.',
    decisions:'The deployment account acts as the expert. The current owner controls transfers and listings. The public catalogue uses read calls, while a compatible wallet is required for state changes in the external application.',
    implementation:'A Vite interface uses Ethers.js to read the Solidity registry. The registry stores ownership history and links to externally hosted images. Local Hardhat and the historical Sepolia deployment are separate.',
    results:'Twelve local Hardhat tests check registration, permissions, transfer, listing, purchase and emitted events. The portfolio links to the public GitHub Pages application.',
    limitations:'The chain records declared claims. Physical authenticity and provenance require independent evidence. The registry has a fixed expert role and no professional contract audit.',
    lessons:'Model the authority for claims explicitly. Keep public read paths independent of wallet-based writes.',
    evidence:[
      {kind:'Conceptual illustration',title:'Local catalogue',context:'Original diagram of the catalogue and declared ownership history. The linked capture shows the application on a local Hardhat network with demonstration records.',source:'Portfolio illustration based on the AntiqueChain public repository',image:'evidence/antique-collection.svg',alt:'The catalogue displays a registered item and its declared ownership history',href:antique+'/blob/HEAD/assets/screenshots/collection.png'},
      {kind:'External demo',title:'Public catalogue interface',context:'External static application. Public browsing depends on the configured RPC.',source:'AntiqueChain on GitHub Pages',href:antiqueDemo},
    ],
  },
  {
    slug:'hadoop-kerberos-security', title:'Hadoop & Kerberos Security Lab', domain:'Infrastructure security',
    summary:'Assessed WebHDFS identity spoofing in an isolated Hadoop lab, measured the impact on synthetic data, and validated Kerberos-based hardening.',
    tech:['Hadoop 3.0.0','HDFS','WebHDFS','Kerberos','SPNEGO','Hadoop KMS','TLS','Podman','Bash','SHA-256'],
    type:'project', role:'Security assessment and infrastructure hardening co-developer', collaborators:'Developed by Aymen Gharbi and Safa Marzouk.', lab:true, repository:hadoop,
    problem:'HDFS enforced restrictive file permissions in the original lab. WebHDFS in simple authentication mode could apply those permissions using a client-declared identity without verifying it. An unverified owner identity was enough to expose a synthetic transaction file to unauthorized reads and replacement.',
    contribution:'We built the isolated Hadoop assessment environment, examined how WebHDFS handled identity, and measured the impact on confidentiality and integrity. We implemented and tested Kerberos and complementary controls, then packaged a hardened lab with automated deployment and verification.',
    decisions:'Keep authorization checks in HDFS and establish identity before those checks run. Use Kerberos with SPNEGO at the web boundary, then protect network traffic, blocks and encryption keys through separate controls.',
    implementation:'The original assessment used a Windows client and a Kali Linux server. The later autonomous build packages Hadoop 3.0.0 and its security services in a single Podman container on Linux. It generates installation-specific security material and persists it separately from HDFS data.',
    results:'The baseline tests recorded HTTP 200 for an unauthorized read and HTTP 201 for unauthorized replacement. A server-side readback confirmed that a synthetic transaction amount changed from 2500 to 9999. After hardening, requests without valid Kerberos authentication received HTTP 401 for both operations.',
    limitations:'Hadoop 3.0.0 is a legacy release. Both phases ran in controlled labs, and the autonomous deployment uses one DataNode. The assessment covers the specific read and replacement requests tested. The automated verifier covers one identity, one file and one NameNode metadata operation inside the container. Multi-role authorization and host-side DataNode redirects remain outside that coverage. The work establishes no production audit or certification.',
    lessons:'File permissions depend on a trustworthy identity. Verify the authentication boundary first, then test authorization, transport, encryption and logging against their own requirements. Repeatable deployment and scoped assertions make the results easier to review.',
    evidence:[
      {kind:'Authentic capture',title:'Synthetic transaction readback',context:'Cropped server-side HDFS output after the replacement test. The highlighted fixture amount is 9999. The original amount, 2500, is recorded in the presentation.',source:'Original Hadoop assessment presentation by Aymen Gharbi and Safa Marzouk · slide 9',image:'evidence/hadoop-readback.webp',alt:'Server-side readback shows synthetic transaction 2 with an amount of 9999.'},
      {kind:'Authentic capture',title:'Kerberos challenge after hardening',context:'Cropped response headers from the post-hardening read test. The server returned HTTP 401 and advertised Negotiate authentication.',source:'Original Hadoop assessment presentation by Aymen Gharbi and Safa Marzouk · slide 11',image:'evidence/hadoop-kerberos-rejection.webp',alt:'Terminal response shows HTTP/1.1 401 Authentication required and WWW-Authenticate: Negotiate.'},
      {kind:'Documented result',title:'Assessment and automated checks',context:'Describes the before and after experiments and the scope of the separate in-container verifier.',source:'Hadoop lab validation notes · v1.0.0',href:hadoopVersion+'/docs/validation.md'},
      {kind:'Public documentation',title:'Podman topology and trust boundaries',context:'Describes the packaged services, published listeners and persistent storage. Includes the source architecture diagram.',source:'Hadoop lab architecture notes · v1.0.0',href:hadoopVersion+'/docs/architecture.md'},
      {kind:'Public documentation',title:'Autonomous security verifier',context:'Checks HDFS access with Kerberos, encryption metadata, decrypted readback integrity and the HTTPS authentication boundary.',source:'Hadoop lab verify.sh · v1.0.0',href:hadoopVersion+'/lab/verify.sh'},
      {kind:'Public documentation',title:'Installation and isolation notes',context:'Lists the Linux and Podman prerequisites and explains how the release is run on an isolated lab host.',source:'Hadoop lab README · v1.0.0',href:hadoopVersion+'/README.md#download--deploy-the-complete-lab'},
      {kind:'Public documentation',title:'Versioned lab bundle',context:'Offline release with its checksum manifest and third-party notices.',source:'Hadoop lab public release · v1.0.0',href:hadoop+'/releases/tag/v1.0.0'},
    ],
  },
  {
    slug:'caeea', title:'Conditional Access Effective Exposure Analyzer', domain:'Identity & access management',
    summary:'Assess who is effectively protected by Entra Conditional Access and explain where identity coverage is incomplete.',
    tech:['Entra ID','Conditional Access','IAM','MFA','PIM','Microsoft Graph','PowerShell 7'], type:'experience', organization:'Consultim-IT', period:'15 July – 31 August 2026', role:'Cybersecurity Intern',
    problem:'A tenant can have many configured policies without a clear answer about effective coverage for a particular identity and access context.',
    contribution:'I designed and implemented CAEEA in PowerShell 7 as a read-only Microsoft Graph analyzer. It assesses identity controls, evaluates Conditional Access and looks for effective exposure, with diagnostics for incomplete measurements.',
    decisions:'Analyze from the identity’s perspective. Report findings, recommendations and unmeasured conditions explicitly. Compare supported policy-applicability scenarios with Microsoft What If and keep protection strength subject to human review.',
    implementation:'Thirteen modules separate acquisition, normalization, identity controls, policy evaluation, effective exposure and reporting responsibilities. The analyzer gathers and resolves directory context, applies two analytical phases and produces an HTML report, JSON snapshot and diagnostics. Live validation used separate test-tenant tooling and permissions.',
    results:'The report records 52 identity controls, 12 Conditional Access checks based on 103 assertions, and 14 exposure detections. Twenty-five offline suites ran 1,867 checks. All 52 catalogue cases were covered offline, with 35 also validated live. The What If comparison found no disagreements among the reported comparisons and distinguishes agreements from coherent, inconclusive and untestable outcomes.',
    limitations:'What If checks selected policy applicability. Protection strength requires human assessment. Microsoft Graph visibility limits the analyzer’s conclusions. The legacy MFA lookup required a broader Graph permission because a dedicated read-only scope was unavailable. The analyzer used it for reads. Seventeen catalogue cases could only be validated offline because of test-tenant platform constraints.',
    lessons:'Treat missing context as a result to report. Verify that a test catches an intentional regression before relying on its passing state.',
    evidence:[
      {kind:'Documented result',title:'Validation scope',context:'25 offline suites, 1,867 automated checks, 52 offline catalogue cases and 35 live. These counts describe separate validation scopes.',source:'Consultim-IT internship report, sections 4.4–4.6 and conclusion (private reference)'},
      {kind:'Public documentation',title:'Conditional Access policy evaluation',context:'Microsoft documents the What If API that independently evaluates policy applicability for a supplied sign-in scenario.',source:'Microsoft Learn',href:'https://learn.microsoft.com/en-us/entra/identity/conditional-access/what-if-tool'},
    ],
  },
  {
    slug:'parcel-content', title:'Parcel Content', domain:'Software engineering',
    summary:'Find parcels by internal or external reference and show item, quantity, image and location in one workflow.',
    tech:['Angular 18','PrimeNG','C#','.NET 8','CQRS','MediatR','Entity Framework Core'], type:'experience', organization:'CASE Tunisia', period:'14 July – 15 August 2025', role:'Web Development Intern',
    problem:'Operators needed a single lookup to inspect parcel contents using either of the two references already used in their workflows.',
    contribution:'I built the Angular interface and .NET query integration for Parcel Content inside the company’s existing management application. I implemented dual-reference lookup, content display and user feedback for loading, missing results and empty input.',
    decisions:'Extend the existing four-layer Clean Architecture and CQRS conventions. Keep lookup orchestration in the application layer and persistence responsibilities in infrastructure.',
    implementation:'Angular and PrimeNG collect the reference and render the results. The API receives the request, dispatches a MediatR query, and the application layer orchestrates access to parcel data through the existing domain and infrastructure boundaries. Entity Framework Core handles persistence access.',
    results:'The module supports two reference types and shows four data elements: product, quantity, image and location. The internship report documents the two successful lookup paths and the three feedback states.',
    limitations:'The project report documents feature behavior. It provides no production adoption, performance benchmark or quantified business impact.',
    lessons:'Design error and loading states as part of the workflow. Fit the feature to the conventions of the application that will maintain it.',
    evidence:[
      {kind:'Documented result',title:'Lookup and feedback coverage',context:'The report records internal and external lookups, loading feedback, missing results and empty input. The portfolio uses a synthetic example.',source:'CASE Tunisia internship report, sections 3.3–3.4 (private reference)'},
    ],
  },
  {
    slug:'mobile-network-monitoring', title:'4G/5G Network Monitoring', domain:'Networks & telecommunications',
    summary:'Explore mobile QoS indicators through a Python notebook and a Flask dashboard.',
    tech:['Python','Flask','scikit-learn','4G','5G'], type:'additional', role:'Academic network monitoring prototype', repository:network,
    problem:'Mobile network metrics need to be viewed together to make link-quality changes easier to interpret.',
    contribution:'The documented project explores network quality indicators, interactive monitoring views and model experiments on prepared data.',
    decisions:'Display throughput, latency, packet loss and RSRP alongside each other so operators can see how the metrics change together.',
    implementation:'Python notebooks prepare and analyze the data. Flask and Matplotlib provide monitoring views for the sample KPIs.',
    results:'The public repository documents the notebook, monitoring scripts and dashboard views.',
    limitations:'The repository includes dataset generation. Evaluation provenance and field generalization require further verification.',
    lessons:'Interpret signal strength alongside throughput, latency and packet loss when assessing QoS.',
    evidence:[{kind:'Public documentation',title:'Monitoring project overview',context:'Public project documentation and example quality-of-service metrics.',source:'4G/5G monitoring README',href:network}],
  },
];

export const projects = work.filter((item) => item.type === 'project');
export const experiences = work.filter((item) => item.type === 'experience');
export const additional = work.filter((item) => item.type === 'additional');
export const workPath = (item: Work) => (item.type === 'experience' ? 'experience/' : 'projects/') + item.slug;
