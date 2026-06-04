export type CredentialRecord={id:string;name:string;primary:string;secondary:string;issuer:string;region:string;status:string;details:readonly string[];protectedFields:string;hashInput:string;storedHash:string|null;revoked:boolean;publicOnly:boolean};
export type ProjectConfig=typeof project;
export const project={
  number:"32",
  slug:"32-transcript-verification",
  title:"Tamper-Proof Transcript Verification System",
  productName:"Transcript Proof Lab",
  logo:{mark:"TP",label:"Transcript Proof",walletSuffix:"TRAN"},
  subtitle:"A transcript scanning and hashing platform where schools anchor official grade records on Stellar and verifiers detect tampering against the original proof.",
  audience:"For registrars, students, admissions offices, employers, and academic auditors.",
  problem:"Students can alter grades, school names, GPA, and graduation status in PDFs while receiving schools wait on slow manual checks.",
  impact:"The verifier shows the scanned transcript details, original Stellar proof, contract address, issue date, and tamper result in seconds.",
  primaryAction:"Scan transcript",
  layout:"forensic",
  accent:"#2563eb",
  searchPlaceholder:"Try Carlo Mendoza, Mapua, GPA 1.73, tamper alert",
  filters:["Verified","Tampered","Appeal","Mapua","2026-05-20"],
  requiresConsent:true,
  consentText:"Student consent and transcript purpose are attached.",
  metrics:[
    {value:"46",label:"course rows in the sample transcript hash"},
    {value:"2 sec",label:"document scan to proof comparison"},
    {value:"100%",label:"grade changes route through school appeal"},
    {value:"1",label:"contract address included per issued transcript"}
  ],
  workflow:[
    {title:"School transcript upload",body:"The registrar uploads official course rows, grades, GPA, school name, graduation status, and issue date to the Stellar contract."},
    {title:"Scanner extraction",body:"The app scans a transcript file, normalizes academic details, and displays the parsed record next to the contract address."},
    {title:"Student delivery",body:"The school sends the signed transcript record to the student with a consent envelope and QR verification URL."},
    {title:"Tamper comparison",body:"If a student edits the PDF, the scanner recomputes the hash and shows the original blockchain proof beside the mismatch."}
  ],
  integrations:[
    {name:"School SIS export",body:"Registrar-grade source data for course, grade, credit, GPA, and graduation status."},
    {name:"CHED tracking feed",body:"School and program identity reconciliation for higher education records."},
    {name:"Admissions batch scanner",body:"Universities can process hundreds of transcripts and return a tamper report."},
    {name:"Student share vault",body:"Signed transcript records are sent to students with expiry-aware access links."}
  ],
  records:[
    {id:"32-001",name:"Carlo M. Mendoza",primary:"BS Information Technology",secondary:"Transcript issued 2026-05-20",issuer:"Mapua University",region:"NCR",status:"Verified",details:["GPA 1.73","46 courses, 148 credits","Contract CTRANS-HASH-32"],protectedFields:"student name, school, courses, grades, credits, GPA, graduation status, transcript date",hashInput:"Carlo M. Mendoza|Mapua University|BSIT|46|148|1.73|Graduated|2026-05-20|grades:32-001",storedHash:null,revoked:false,publicOnly:false},
    {id:"32-002",name:"Leah B. Navarro",primary:"BS Biology",secondary:"Transcript issued 2026-04-11",issuer:"Silliman University",region:"Region VII",status:"Review",details:["GPA 1.91","Grade appeal open","Contract CTRANS-HASH-32"],protectedFields:"student name, school, courses, grades, credits, GPA, graduation status, transcript date",hashInput:"Leah B. Navarro|Silliman University|BS Biology|38|112|1.91|Transfer Candidate|2026-04-11|grades:32-002",storedHash:null,revoked:false,publicOnly:false},
    {id:"32-003",name:"Patrick O. Lim",primary:"BS Business Administration",secondary:"Scanned edited transcript",issuer:"Claimed FEU Manila",region:"NCR",status:"Verified",details:["Displayed GPA 1.18","Original GPA 1.88","Tamper alert on 2026-05-23"],protectedFields:"student name, school, courses, grades, credits, GPA, graduation status, transcript date",hashInput:"Patrick O. Lim|FEU Manila|BSBA|42|132|1.88|Graduated|2025-06-10|grades:32-003",storedHash:"stellar:0000f00d",revoked:false,publicOnly:true}
  ],
  ledger:[
    {time:"2026-05-20 14:11",event:"Transcript uploaded",actor:"Mapua Registrar",record:"Carlo M. Mendoza",tx:"ST32B5A180"},
    {time:"2026-05-20 14:12",event:"Student record sent",actor:"Transcript Proof Lab",record:"Carlo M. Mendoza",tx:"ST32B6219D"},
    {time:"2026-05-23 09:16",event:"Tamper mismatch detected",actor:"Admissions Scanner",record:"Patrick O. Lim",tx:"ST32C421A0"},
    {time:"2026-05-23 09:31",event:"Grade appeal opened",actor:"Silliman Registrar",record:"Leah B. Navarro",tx:"ST32D819AF"}
  ],
  action:{title:"Upload Transcript Record",body:"Scan registrar rows, compute the official transcript digest, and generate a student-shareable proof.",submit:"Anchor transcript",success:"Transcript anchored, contract address attached, and student delivery packet generated.",fields:[
    {label:"Student and school",name:"student",placeholder:"Carlo M. Mendoza, Mapua University"},
    {label:"Transcript date",name:"date",placeholder:"2026-05-20"},
    {label:"Course rows",name:"rows",type:"textarea",placeholder:"Course code, grade, units, semester"}
  ]},
  batch:{title:"Admissions Batch Scanner",body:"Paste applicant transcript summaries to simulate scan, parse, and ledger comparison.",placeholder:"Carlo M. Mendoza, Mapua, GPA 1.73, 2026-05-20\nPatrick O. Lim, FEU, displayed GPA 1.18",submit:"Scan transcript batch"},
  signal:{title:"Scan-to-proof transcript flow",body:"The MVP shows parsed transcript details, contract address, issue date, and mismatch evidence side by side.",items:["Transcript scan","Original proof","Tamper alert"]},
  contractMethods:["upload_transcript(record_id, transcript_record)","get_transcript(record_id)","compare_transcript(record_id, scanned_hash)","open_grade_appeal(record_id, appeal_hash)","grant_consent(record_id, verifier)"],
  stellar:{caip2:"stellar:testnet",network:"testnet",rpcUrl:"https://soroban-testnet.stellar.org",horizonUrl:"https://horizon-testnet.stellar.org",contractAlias:"CTRANS-HASH-32",contractModule:"TranscriptIntegrity",anchor:"CHED higher education tracking feed",finality:"3-5 seconds",asset:"XLM + USDC:SAC",paymentRail:"x402 paid verification API"},
  standards:["SEP-0010","SEP-0041","SEP-0048","CAP-0058","CAP-0059"],
  zk:{enabled:true,statement:"ZK proof mode can prove student consent and school-issued status without revealing full grade rows.",primitive:"BLS12-381 / Groth16 verifier gateway"}
} as const;
