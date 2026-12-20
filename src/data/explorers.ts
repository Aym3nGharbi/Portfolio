export type Step = { label: string; title: string; detail: string; note?: string; };
export type Sequence = { title: string; intro: string; steps: Step[]; };

export const hadoopSteps: Step[] = [
  {label:'Assessment',title:'Original Windows and Kali assessment',detail:'A Windows client used PowerShell and curl to exercise WebHDFS on a Kali Linux server running Apache Hadoop 3.0.0. The NameNode served namespace and permission checks. For file content, WebHDFS redirected the client to the DataNode that served the blocks.'},
  {label:'Identity',title:'Authorization relied on an unverified identity',detail:'The protected directory denied the visitor identity. The same permissions granted access when the service accepted an unverified claim to the owner identity. Simple authentication left HDFS without a trustworthy identity to authorize.'},
  {label:'Impact',title:'Confidentiality and integrity of the synthetic fixture',detail:'The assessment confirmed an unauthorized read of the synthetic transactions.csv fixture and replacement of its contents. A separate server-side readback confirmed the change in a transaction amount from 2500 to 9999.'},
  {label:'Hardening',title:'Kerberos establishes the identity boundary',detail:'MIT Kerberos issues tickets for lab identities and services. SPNEGO uses Kerberos to authenticate WebHDFS clients, so the authorization decision can rely on a verified identity. The complementary controls protect transport, storage and access decisions.'},
  {label:'Validation',title:'Unauthenticated requests were rejected',detail:'The hardened lab returned HTTP 401 for the tested read and replacement requests without valid Kerberos authentication. The read response included a Negotiate challenge. These results measure the authentication boundary for the two requests in the assessment.',note:'The before and after comparison and cropped response evidence appear in Results and Evidence.'},
  {label:'Podman deployment',title:'Repeatable deployment and verification',detail:'The later amd64 Linux package runs Hadoop 3.0.0, an MIT Kerberos KDC and Hadoop KMS in one Podman container. It generates security material per installation and uses separate persistent volumes for HDFS state and secrets.',note:'The autonomous verifier expects an authenticated HTTP 200 for a read-only NameNode metadata request. That check is separate from the unauthorized HTTP 200 observed in the original assessment.'},
];

export const sequences: Record<string, Sequence> = {
  'caeea': {
    title:'Analysis process', intro:'Illustrative flow using a fictional identity and policy context. Every step runs locally as a static example.',
    steps:[
      {label:'Acquire',title:'Collect a read-only snapshot',detail:'The analyzer reads policies and directory context through Microsoft Graph. In this example, a fictional identity belongs to an included group.',note:'Illustrative input: Research User, member of the Engineering group.'},
      {label:'Resolve',title:'Resolve the effective context',detail:'Normalize the inputs and resolve relevant group and policy scope before assessing the identity. Missing information remains visible in diagnostics.',note:'Illustrative context: group membership is known, while one optional signal is unavailable.'},
      {label:'Evaluate',title:'Run the two analytical phases',detail:'Evaluate configuration controls and Conditional Access baselines, then examine effective exposure from the identity perspective.',note:'Illustrative outcome: one policy applies in the supplied context. Its strength requires review.'},
      {label:'Report',title:'Explain the exposure',detail:'Present evidence-backed findings, items for human judgment and unmeasured conditions. The optional What If comparison addresses selected applicability predictions.',note:'Illustrative report note: policy applies, protection strength unassessed.'},
    ],
  },
  'parcel-content': {
    title:'Clean Architecture explorer',intro:'The company’s existing four-layer architecture, illustrated with the Parcel Content query.',
    steps:[
      {label:'Presentation',title:'Presentation / API',detail:'The Angular UI accepts a reference and shows loading, a missing result or an empty-input message. The .NET API receives a valid lookup request and dispatches it.'},
      {label:'Application',title:'Application',detail:'A MediatR query handler coordinates this read operation. The CQRS query provides the content needed by the UI.'},
      {label:'Domain',title:'Domain',detail:'The existing domain supplies business entities and contracts. It is the inner layer and does not depend on the API or persistence implementation.'},
      {label:'Infrastructure',title:'Infrastructure',detail:'Entity Framework Core implements persistent access through the existing architecture. Storage concerns remain outside the domain.'},
    ],
  },
  'azure-zero-trust': {
    title:'Architecture explorer',intro:'Explore the defensive responsibilities recorded in the academic deployment and the versioned infrastructure.',
    steps:[
      {label:'Ingress',title:'Application Gateway WAF v2',detail:'The historical public HTTPS entry point inspected application requests in prevention mode. The gateway listener used a certificate sourced from Key Vault through managed identity.',note:'Path: application user → WAF listener → application VM.'},
      {label:'Routing',title:'Azure Firewall',detail:'The historical deployment used user-defined routes to steer selected traffic through a stateful firewall. This centralized network filtering and logging.',note:'Inspect the current routes before drawing conclusions about effective exposure.'},
      {label:'Segmentation',title:'VNet and NSGs',detail:'Subnet boundaries separated the application, administration and security services. NSGs provided granular network restrictions.',note:'Application-layer inspection and network segmentation address different traffic conditions.'},
      {label:'Identity',title:'Point-to-Site VPN and Entra ID',detail:'Administrative access used the documented VPN and identity authentication. The app delivery runner had a separate delivery role.'},
      {label:'Delivery',title:'Terraform and GitHub Actions',detail:'Terraform provisioned infrastructure. The application delivery workflow used a self-hosted runner to update the container and perform a health check.'},
      {label:'Observability',title:'Diagnostic logs',detail:'The historical report records centralized logs for inspecting WAF rule decisions. The current module layout differs from that report.'},
    ],
  },
  'wazuh-soc': {
    title:'INC-001 incident timeline',intro:'29 November 2026, Tunisia time (UTC+1). Timestamps describe a single academic scenario.',
    steps:[
      {label:'Detection',title:'17:15:57.812 · First alert',detail:'Wazuh detected repeated failures about 40.8 seconds after the controlled test began. A successful login was observed at 17:16:12 and a correlated alert followed at 17:16:13.791.'},
      {label:'Investigation',title:'17:25–17:40 · Triage and escalation',detail:'The presentation records ticket handling at 17:25 and P3 qualification and escalation at 17:40. The team correlated authentication evidence and preserved two files with SHA-256 verification.'},
      {label:'Containment',title:'17:50 · Containment verified',detail:'The connection test from the designated test source timed out. The team retained administrative access and restricted the unwanted source.',note:'Approximately 34 minutes after first detection.'},
      {label:'Recovery',title:'18:00 · Technical recovery',detail:'The team verified legitimate SSH access, service health and Wazuh telemetry after remediation. The incident manager still required post-remediation monitoring before formal closure.',note:'Approximately 44 minutes after first detection. Recovery time is reported to the minute.'},
    ],
  },
  'ai-assisted-security': {
    title:'Human review workflow',intro:'An illustrative reading exercise using a fictional observation.',
    steps:[
      {label:'Scope',title:'Set the boundaries',detail:'The researcher defines the application context, authorization and stop conditions before reviewing evidence.'},
      {label:'Observe',title:'Record what happened',detail:'Fictional observation: two views in a training interface show different labels for the same operation. The reviewer records the context and observed behavior.'},
      {label:'Review',title:'Assess the hypothesis',detail:'An assistant can group observations and propose questions. The reviewer checks expected behavior, alternative explanations and supporting evidence.'},
      {label:'Document',title:'Record the evidence decision',detail:'The fictional observation lacks enough evidence for a finding. The review notes record the observation, the unresolved question and the checks completed.'},
    ],
  },
  'antiquechain': {
    title:'Registry roles',intro:'Read-only explanation of the local registry model.',
    steps:[
      {label:'Expert',title:'Record the initial declaration',detail:'The fixed expert role may register an object and its first declared owner.'},
      {label:'Owner',title:'Manage the declared ownership',detail:'The recorded owner may transfer a record or manage its listing. State changes in the external app require wallet authorization.'},
      {label:'Visitor',title:'Browse the declared history',detail:'The public catalogue reads object records and their history. Off-chain evidence is needed to assess physical authenticity.'},
    ],
  },
};

export const alertVersions: Step[] = [
  {label:'V1 method',title:'From observable signals to an explainable graph',detail:'Compare observable similarity and causal compatibility, score candidate pairs using deterministic rules or a learned model, then reconstruct groups with links back to their source events.',note:'Synthetic illustration: repeated authentication observations and a later session record can suggest a relationship. The edge represents a hypothesis supported by observed fields.'},
  {label:'V1 pair results',title:'Nested scenario-grouped pair evaluation',detail:'Eight AIT-ADS scenarios. Each outer fold holds one scenario out. The inner search selects the configuration, threshold and iteration count. Scores are macro averages over the outer scenarios.'},
  {label:'V1 graph results',title:'Out-of-fold AIT graph reconstruction',detail:'Compare the initial ML-only graph with a manual-and-ML core plus constrained ML bridges on AIT attack nodes. The manual-only baseline performed better in the reported SOCBED graph comparison.'},
  {label:'V2 status',title:'Provenance and supervision before training',detail:'V2 separates observable candidates, verified supervision, model scores and reconstructed edges. Partitions are separated by physical campaign. No V2 model has been trained.',note:'188 synthetic software tests passed on 18 November 2026, according to the public implementation snapshot. Training readiness: false.'},
];

export const idsSteps: Step[] = [
  {label:'Dataset',title:'TII-SSRC-23 flow data',detail:'The loaded CSV contained 8,656,767 rows and 86 columns across 32 traffic subtypes. After rounding and removal of duplicates, 7,252,154 rows remained.'},
  {label:'Class imbalance',title:'1,301 benign flows in the original CSV',detail:'The remaining 8,655,466 original flows were malicious. Rare subtype supports were also low in the held-out test set: 8 GREETH and 14 Mirai UDP observations. Macro F1 gives each subtype equal weight.'},
  {label:'Preparation',title:'Fit feature transformations on the training split',detail:'Remove identifiers and ports, round and deduplicate, then stratify 80/20. Fit imputation, scaling and protocol encoding on training data. The notebook records 77 preprocessed inputs and 79 transformed columns.'},
  {label:'Training',title:'Random Forest and XGBoost',detail:'The notebook trained a 100-tree Random Forest and a 300-estimator XGBoost model. Both used the same stratified split.',note:'Training rows: 5,801,723. Test rows: 1,450,431.'},
  {label:'Evaluation',title:'Compare the saved test results',detail:'XGBoost leads on accuracy by 0.06 percentage points. Random Forest leads on macro F1 by 3.12 points. The random flow split and comparison on the test set limit the strength of the conclusions.'},
];
