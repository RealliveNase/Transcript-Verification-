#![no_std]

use soroban_sdk::{contract, contractevent, contractimpl, contracttype, Address, BytesN, Env, String};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct TranscriptRecord {
    pub issuer: Address,
    pub student_name: String,
    pub school_name: String,
    pub program: String,
    pub gpa: String,
    pub transcript_date: String,
    pub graduation_status: String,
    pub grades_hash: BytesN<32>,
    pub transcript_hash: BytesN<32>,
    pub contract_alias: String,
    pub issued_ledger: u32,
    pub status: u32,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct TranscriptComparison {
    pub record_id: BytesN<32>,
    pub expected_hash: BytesN<32>,
    pub scanned_hash: BytesN<32>,
    pub matched: bool,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    Transcript(BytesN<32>),
    Appeal(BytesN<32>),
    Consent(BytesN<32>, Address),
    Nullifier(BytesN<32>),
}

#[contractevent(topics = ["transcript_uploaded"])]
pub struct TranscriptUploadedEvent {
    pub record_id: BytesN<32>,
    pub issuer: Address,
    pub transcript_hash: BytesN<32>,
}

#[contractevent(topics = ["tamper_checked"])]
pub struct TamperCheckedEvent {
    pub record_id: BytesN<32>,
    pub matched: bool,
}

#[contract]
pub struct TranscriptIntegrity;

#[contractimpl]
impl TranscriptIntegrity {
    pub fn __constructor(env: Env, admin: Address) {
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    pub fn upload_transcript(
        env: Env,
        issuer: Address,
        record_id: BytesN<32>,
        student_name: String,
        school_name: String,
        program: String,
        gpa: String,
        transcript_date: String,
        graduation_status: String,
        grades_hash: BytesN<32>,
        transcript_hash: BytesN<32>,
        contract_alias: String,
    ) -> TranscriptRecord {
        issuer.require_auth();
        let record = TranscriptRecord {
            issuer: issuer.clone(),
            student_name,
            school_name,
            program,
            gpa,
            transcript_date,
            graduation_status,
            grades_hash,
            transcript_hash: transcript_hash.clone(),
            contract_alias,
            issued_ledger: env.ledger().sequence(),
            status: 1,
        };
        env.storage().persistent().set(&DataKey::Transcript(record_id.clone()), &record);
        env.storage().persistent().extend_ttl(&DataKey::Transcript(record_id.clone()), 17280, 518400);
        TranscriptUploadedEvent { record_id, issuer, transcript_hash }.publish(&env);
        record
    }

    pub fn get_transcript(env: Env, record_id: BytesN<32>) -> Option<TranscriptRecord> {
        env.storage().persistent().get(&DataKey::Transcript(record_id))
    }

    pub fn compare_transcript(env: Env, record_id: BytesN<32>, scanned_hash: BytesN<32>) -> TranscriptComparison {
        let record: TranscriptRecord = env.storage().persistent().get(&DataKey::Transcript(record_id.clone())).unwrap();
        let matched = record.transcript_hash == scanned_hash;
        TamperCheckedEvent { record_id: record_id.clone(), matched }.publish(&env);
        TranscriptComparison { record_id, expected_hash: record.transcript_hash, scanned_hash, matched }
    }

    pub fn open_grade_appeal(env: Env, student: Address, record_id: BytesN<32>, appeal_hash: BytesN<32>) {
        student.require_auth();
        env.storage().persistent().set(&DataKey::Appeal(record_id), &appeal_hash);
    }

    pub fn grant_consent(env: Env, subject: Address, record_id: BytesN<32>, verifier: Address) {
        subject.require_auth();
        env.storage().temporary().set(&DataKey::Consent(record_id, verifier), &true);
    }

    pub fn register_zk_nullifier(env: Env, subject: Address, nullifier: BytesN<32>) {
        subject.require_auth();
        if env.storage().persistent().has(&DataKey::Nullifier(nullifier.clone())) {
            panic!("nullifier already used")
        }
        env.storage().persistent().set(&DataKey::Nullifier(nullifier), &true);
    }
}
