-- ==============================================================================
-- NYAYATRACE POSTGRESQL + PGVECTOR DATABASE SCHEMA
-- ==============================================================================
-- Compliant with Sections 24-30 of NyayaTrace Specification
-- Supports full legal hierarchy, citations, amendments, and embeddings.

-- Enable pgvector extension for semantic search
CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. JURISDICTIONS
CREATE TABLE IF NOT EXISTS jurisdictions (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(64) NOT NULL, -- 'CENTRAL', 'STATE', 'MUNICIPAL'
    code VARCHAR(32) NOT NULL, -- 'IN', 'TG', etc.
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. USERS
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(32) DEFAULT 'CITIZEN', -- 'CITIZEN', 'ADMIN', 'LEGAL_VERIFIER'
    phone VARCHAR(32),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. CASES
CREATE TABLE IF NOT EXISTS cases (
    id VARCHAR(64) PRIMARY KEY, -- e.g. 'NYT-2026-000124'
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(64) NOT NULL, -- 'Traffic', 'Police', 'Hospital', 'Education', 'Consumer', etc.
    status VARCHAR(64) DEFAULT 'DRAFT', -- 'Draft', 'Evidence Collection', 'Ready to Submit', 'Submitted', 'Awaiting Response', 'Resolved', 'Escalation Required'
    authority VARCHAR(255),
    incident_date DATE,
    incident_time TIME,
    location VARCHAR(255),
    jurisdiction_id VARCHAR(64) REFERENCES jurisdictions(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. INCIDENTS
CREATE TABLE IF NOT EXISTS incidents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id VARCHAR(64) REFERENCES cases(id) ON DELETE CASCADE,
    raw_statement TEXT NOT NULL,
    voice_recording_url TEXT,
    summary TEXT,
    main_issue TEXT,
    parties_involved TEXT[],
    evidence_mentioned TEXT[],
    missing_information TEXT[],
    possible_legal_category VARCHAR(64),
    authority_involved VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. EVIDENCE
CREATE TABLE IF NOT EXISTS evidence (
    id VARCHAR(64) PRIMARY KEY, -- e.g. 'EVD-001'
    case_id VARCHAR(64) REFERENCES cases(id) ON DELETE CASCADE,
    type VARCHAR(64) NOT NULL, -- 'Traffic Challan', 'Dashcam Video', 'Medical Record', 'Receipt', 'Notice'
    file_name VARCHAR(255) NOT NULL,
    file_url TEXT NOT NULL,
    file_size_bytes BIGINT,
    mime_type VARCHAR(128),
    upload_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    related_event_id VARCHAR(64),
    status VARCHAR(64) DEFAULT 'Processed', -- 'Uploaded', 'Processing', 'Processed', 'Extraction Failed'
    extracted_metadata JSONB, -- { challan_no, fine_amount, violation, authority, section, date, vehicle_no }
    notes TEXT
);

-- 6. TIMELINE EVENTS
CREATE TABLE IF NOT EXISTS timeline_events (
    id VARCHAR(64) PRIMARY KEY,
    case_id VARCHAR(64) REFERENCES cases(id) ON DELETE CASCADE,
    event_timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    source_type VARCHAR(64) NOT NULL, -- 'USER STATEMENT', 'EVIDENCE SUPPORTED', 'UNVERIFIED'
    evidence_id VARCHAR(64) REFERENCES evidence(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. LEGAL SOURCES
CREATE TABLE IF NOT EXISTS legal_sources (
    id VARCHAR(64) PRIMARY KEY,
    source_name VARCHAR(255) NOT NULL, -- 'India Code', 'eGazette of India', 'Telangana Law Dept'
    official_base_url TEXT NOT NULL,
    authority_name VARCHAR(255) NOT NULL,
    is_authoritative BOOLEAN DEFAULT TRUE,
    terms_of_use_url TEXT,
    last_verified TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. ACTS
CREATE TABLE IF NOT EXISTS acts (
    id VARCHAR(64) PRIMARY KEY, -- e.g. 'ACT-MVA-1988'
    act_name VARCHAR(255) NOT NULL,
    act_number VARCHAR(64),
    year INTEGER NOT NULL,
    ministry VARCHAR(255),
    department VARCHAR(255),
    jurisdiction_id VARCHAR(64) REFERENCES jurisdictions(id),
    enactment_date DATE,
    commencement_date DATE,
    status VARCHAR(64) DEFAULT 'CURRENT', -- 'CURRENT', 'AMENDED', 'REPEALED', 'SUPERSEDED'
    official_source_id VARCHAR(64) REFERENCES legal_sources(id),
    official_source_url TEXT NOT NULL,
    last_verified TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. CHAPTERS
CREATE TABLE IF NOT EXISTS chapters (
    id VARCHAR(64) PRIMARY KEY,
    act_id VARCHAR(64) REFERENCES acts(id) ON DELETE CASCADE,
    chapter_number VARCHAR(32) NOT NULL,
    chapter_title VARCHAR(255) NOT NULL,
    summary TEXT
);

-- 10. SECTIONS
CREATE TABLE IF NOT EXISTS sections (
    id VARCHAR(64) PRIMARY KEY, -- e.g. 'SEC-MVA-184'
    act_id VARCHAR(64) REFERENCES acts(id) ON DELETE CASCADE,
    chapter_id VARCHAR(64) REFERENCES chapters(id) ON DELETE SET NULL,
    section_number VARCHAR(32) NOT NULL, -- e.g. '184'
    section_title VARCHAR(255) NOT NULL, -- 'Driving dangerously'
    section_text TEXT NOT NULL,
    simple_explanation TEXT,
    applicability TEXT,
    evidentiary_standard TEXT,
    status VARCHAR(64) DEFAULT 'CURRENT', -- 'CURRENT', 'AMENDED', 'REPEALED', 'SUPERSEDED', 'NEEDS_VERIFICATION'
    effective_from DATE,
    effective_until DATE,
    official_source_url TEXT NOT NULL,
    last_verified TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 11. SUBSECTIONS
CREATE TABLE IF NOT EXISTS subsections (
    id VARCHAR(64) PRIMARY KEY,
    section_id VARCHAR(64) REFERENCES sections(id) ON DELETE CASCADE,
    subsection_number VARCHAR(32) NOT NULL, -- '(1)', '(2)'
    subsection_text TEXT NOT NULL,
    status VARCHAR(64) DEFAULT 'CURRENT'
);

-- 12. CLAUSES
CREATE TABLE IF NOT EXISTS clauses (
    id VARCHAR(64) PRIMARY KEY,
    subsection_id VARCHAR(64) REFERENCES subsections(id) ON DELETE CASCADE,
    clause_identifier VARCHAR(32) NOT NULL, -- '(a)', '(b)'
    clause_text TEXT NOT NULL
);

-- 13. RULES & REGULATIONS
CREATE TABLE IF NOT EXISTS rules (
    id VARCHAR(64) PRIMARY KEY,
    act_id VARCHAR(64) REFERENCES acts(id) ON DELETE CASCADE,
    rule_number VARCHAR(32) NOT NULL,
    rule_title VARCHAR(255) NOT NULL,
    rule_text TEXT NOT NULL,
    jurisdiction_id VARCHAR(64) REFERENCES jurisdictions(id),
    status VARCHAR(64) DEFAULT 'CURRENT',
    effective_from DATE,
    effective_until DATE,
    official_source_url TEXT NOT NULL,
    last_verified TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 14. AMENDMENTS
CREATE TABLE IF NOT EXISTS amendments (
    id VARCHAR(64) PRIMARY KEY,
    act_id VARCHAR(64) REFERENCES acts(id) ON DELETE CASCADE,
    section_id VARCHAR(64) REFERENCES sections(id) ON DELETE SET NULL,
    original_text TEXT NOT NULL,
    amended_text TEXT NOT NULL,
    amending_act VARCHAR(255) NOT NULL,
    amendment_date DATE NOT NULL,
    effective_date DATE NOT NULL,
    official_source_url TEXT NOT NULL
);

-- 15. LEGAL CHUNKS (FOR PGVECTOR SEMANTIC RAG)
CREATE TABLE IF NOT EXISTS legal_chunks (
    id VARCHAR(64) PRIMARY KEY,
    source_id VARCHAR(64) REFERENCES legal_sources(id),
    act_id VARCHAR(64) REFERENCES acts(id) ON DELETE CASCADE,
    section_id VARCHAR(64) REFERENCES sections(id) ON DELETE CASCADE,
    chunk_text TEXT NOT NULL,
    embedding vector(768), -- Matches Gemini text-embedding-004 / 768-dim embeddings
    metadata JSONB NOT NULL -- { act_name, section_number, chapter, jurisdiction, status, effective_date, source, last_verified }
);

CREATE INDEX IF NOT EXISTS legal_chunks_embedding_idx ON legal_chunks USING hnsw (embedding vector_cosine_ops);
CREATE INDEX IF NOT EXISTS legal_chunks_metadata_idx ON legal_chunks USING gin (metadata);

-- 16. CASE UPDATES / ESCALATION LOGS
CREATE TABLE IF NOT EXISTS case_updates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id VARCHAR(64) REFERENCES cases(id) ON DELETE CASCADE,
    update_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    status_change_to VARCHAR(64),
    official_reference_no VARCHAR(128),
    created_by UUID REFERENCES users(id)
);
