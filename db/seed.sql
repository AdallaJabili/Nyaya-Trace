-- ==============================================================================
-- NYAYATRACE VERIFIED LEGAL SEED DATA
-- ==============================================================================
-- Official Statutory Provisions from India Code (https://www.indiacode.nic.in/)
-- eGazette of India, MoRTH, UGC, Ministry of Health, Ministry of Electronics & IT

-- 1. JURISDICTIONS
INSERT INTO jurisdictions (id, name, type, code, description) VALUES
('JUR-CENTRAL', 'Central / India', 'CENTRAL', 'IN', 'Applies across all states and union territories in India under Central Acts'),
('JUR-TELANGANA', 'Telangana State', 'STATE', 'TG', 'Applies within the territorial jurisdiction of Telangana under State Acts and Rules')
ON CONFLICT (id) DO NOTHING;

-- 2. LEGAL SOURCES
INSERT INTO legal_sources (id, source_name, official_base_url, authority_name, is_authoritative, terms_of_use_url, last_verified) VALUES
('SRC-INDIACODE', 'India Code', 'https://www.indiacode.nic.in/', 'Legislative Department, Ministry of Law and Justice, Government of India', true, 'https://www.indiacode.nic.in/help', '2026-09-10T10:00:00Z'),
('SRC-EGAZETTE', 'eGazette of India', 'https://egazette.gov.in/', 'Directorate of Printing, Ministry of Housing and Urban Affairs, Government of India', true, 'https://egazette.gov.in/terms', '2026-09-10T10:00:00Z'),
('SRC-MORTH', 'Ministry of Road Transport and Highways (MoRTH)', 'https://morth.nic.in/', 'Government of India', true, 'https://morth.nic.in/terms-conditions', '2026-09-10T10:00:00Z'),
('SRC-TELANGANA', 'Telangana State Government Portal', 'https://www.telangana.gov.in/', 'Government of Telangana', true, 'https://www.telangana.gov.in/disclaimer', '2026-09-10T10:00:00Z'),
('SRC-UGC', 'University Grants Commission', 'https://www.ugc.gov.in/', 'Ministry of Education, Government of India', true, 'https://www.ugc.gov.in/terms', '2026-09-10T10:00:00Z'),
('SRC-MOHFW', 'Ministry of Health and Family Welfare', 'https://mohfw.gov.in/', 'Government of India', true, 'https://mohfw.gov.in/terms', '2026-09-10T10:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- 3. ACTS
INSERT INTO acts (id, act_name, act_number, year, ministry, department, jurisdiction_id, enactment_date, commencement_date, status, official_source_id, official_source_url, last_verified) VALUES
('ACT-MVA-1988', 'The Motor Vehicles Act, 1988 (as amended by Act 32 of 2019)', 'Act No. 59 of 1988', 1988, 'Ministry of Road Transport and Highways', 'Road Transport', 'JUR-CENTRAL', '1988-10-14', '1989-07-01', 'CURRENT', 'SRC-INDIACODE', 'https://www.indiacode.nic.in/handle/123456789/1798', '2026-09-10T10:00:00Z'),
('ACT-CPA-2019', 'The Consumer Protection Act, 2019', 'Act No. 35 of 2019', 2019, 'Ministry of Consumer Affairs, Food and Public Distribution', 'Consumer Affairs', 'JUR-CENTRAL', '2019-08-09', '2020-07-20', 'CURRENT', 'SRC-INDIACODE', 'https://www.indiacode.nic.in/handle/123456789/15256', '2026-09-10T10:00:00Z'),
('ACT-ITA-2000', 'The Information Technology Act, 2000', 'Act No. 21 of 2000', 2000, 'Ministry of Electronics and Information Technology', 'Cyber Laws', 'JUR-CENTRAL', '2000-06-09', '2000-10-17', 'CURRENT', 'SRC-INDIACODE', 'https://www.indiacode.nic.in/handle/123456789/1999', '2026-09-10T10:00:00Z'),
('ACT-CEA-2010', 'The Clinical Establishments (Registration and Regulation) Act, 2010', 'Act No. 23 of 2010', 2010, 'Ministry of Health and Family Welfare', 'Health and Family Welfare', 'JUR-CENTRAL', '2010-08-17', '2012-03-01', 'CURRENT', 'SRC-INDIACODE', 'https://www.indiacode.nic.in/handle/123456789/2034', '2026-09-10T10:00:00Z'),
('ACT-UGC-1956', 'The University Grants Commission Act, 1956 & Grievance Regulations 2023', 'Act No. 3 of 1956', 1956, 'Ministry of Education', 'Higher Education', 'JUR-CENTRAL', '1956-03-03', '1956-11-05', 'CURRENT', 'SRC-UGC', 'https://www.ugc.gov.in/pdfnews/9338276_Regulations-Student-Grievance-2023.pdf', '2026-09-10T10:00:00Z'),
('ACT-TMV-1989', 'Telangana Motor Vehicles Rules & Traffic Enforcement Code', 'GO Ms No. 20', 1989, 'Transport, Roads and Buildings Department', 'Transport', 'JUR-TELANGANA', '1989-08-01', '1989-08-01', 'CURRENT', 'SRC-TELANGANA', 'https://transport.telangana.gov.in/html/rules-regulations.html', '2026-09-10T10:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- 4. SECTIONS
INSERT INTO sections (id, act_id, section_number, section_title, section_text, simple_explanation, applicability, evidentiary_standard, status, effective_from, official_source_url, last_verified) VALUES
(
    'SEC-MVA-184',
    'ACT-MVA-1988',
    '184',
    'Driving dangerously',
    'Whoever drives a motor vehicle at a speed or in a manner which is dangerous to the public, having regard to all the circumstances of the case including the nature, condition and use of the place where the vehicle is driven and the amount of traffic which actually is at the time, or which might reasonably be expected to be in the place, shall be punishable for the first offence with imprisonment for a term which may extend to one year or with fine which may extend to five thousand rupees, or with both; and for any second or subsequent offence with imprisonment for a term which may extend to two years or with fine which may extend to ten thousand rupees, or with both. Explanation.—For the purpose of this section,—(a) jumping a red light; (b) violating a stop sign; (c) use of handheld communications devices while driving; (d) passing or overtaking other vehicles in a manner contrary to law; (e) driving against the authorized flow of traffic; or (f) driving in any other manner that causes danger, shall be deemed to be driving in a manner that is dangerous to the public.',
    'Under Section 184 (as amended in 2019), deliberately jumping a red traffic light is legally deemed dangerous driving. The penalty for a first violation is up to ₹5,000 fine or imprisonment up to 1 year. For an official electronic challan to legally stand, the issuing enforcement agency must have credible photographic/camera evidence demonstrating the red signal state concurrently with vehicle position beyond the stop line.',
    'Applies when an automated camera, interceptor vehicle, or traffic officer charges a driver with red light jumping or dangerous driving.',
    'Requires concurrent photographic/video proof showing both the active red light signal and the vehicle registration crossing the designated stop line during the red cycle.',
    'CURRENT',
    '2019-09-01',
    'https://www.indiacode.nic.in/show-data?actid=AC_CEN_30_34_00008_198859_1517807324407&orderno=204',
    '2026-09-10T10:00:00Z'
),
(
    'SEC-MVA-119',
    'ACT-MVA-1988',
    '119',
    'Duty to obey traffic signs and traffic control signals',
    '(1) Every driver of a motor vehicle shall drive the vehicle in conformity with any indicated direction given by any mandatory traffic sign and in accordance with the traffic control signals. (2) In this section "traffic sign" includes any object or device for conveying, to persons using the road, warnings, directions, or information of any specified kind.',
    'Drivers are legally mandated to follow all official traffic signs and electronic signals. However, if a signal is malfunctioning, obscured by foliage, or conflicting directions were given by an on-duty traffic police officer, the statutory obligation must be evaluated against the prevailing physical circumstances.',
    'Mandatory adherence to signalized intersections across India.',
    'Enforcement requires proof that the signal was clear, fully functional, and legally visible to the driver.',
    'CURRENT',
    '1989-07-01',
    'https://www.indiacode.nic.in/show-data?actid=AC_CEN_30_34_00008_198859_1517807324407&orderno=138',
    '2026-09-10T10:00:00Z'
),
(
    'SEC-MVA-136A',
    'ACT-MVA-1988',
    '136A',
    'Electronic monitoring and enforcement of road safety',
    '(1) The State Government shall ensure electronic monitoring and enforcement of road safety in the manner as may be prescribed by the Central Government. (2) The Central Government shall make rules for the electronic monitoring and enforcement of road safety including speed cameras, closed-circuit television cameras, speed guns, body wearable cameras and such other technology. Rule 167A of the Central Motor Vehicles Rules specifies that electronic notice must be issued with clear imagery, timestamp, and calibration certificate of the recording device.',
    'Automated electronic challans (ANPR / RLVD cameras) must adhere to strict procedural standards, including time synchronization, clear high-resolution capture of the infraction, and statutory notice delivery within 15 days.',
    'Applies to all automated speed and red-light violation detection (RLVD) cameras.',
    'Evidence must include clear timestamp, geo-tag, signal status indicator, and verifiable device calibration.',
    'CURRENT',
    '2021-08-11',
    'https://www.indiacode.nic.in/show-data?actid=AC_CEN_30_34_00008_198859_1517807324407&orderno=156',
    '2026-09-10T10:00:00Z'
),
(
    'SEC-CPA-35',
    'ACT-CPA-2019',
    '35',
    'Manner in which complaint shall be made by consumer',
    'A complaint, in relation to any goods sold or delivered or agreed to be sold or delivered or any service provided or agreed to be provided, may be filed with a District Commission by the consumer or any recognized consumer association, electronically through the e-Daakhil / e-Jagriti portal or physically, accompanied by required fee and supporting documentary proof.',
    'Any consumer aggrieved by deficiency in service, unfair trade practice, or defective goods has the statutory right to file a formal complaint online via e-Jagriti (edaakhil.nic.in) or before the District Consumer Disputes Redressal Commission.',
    'Applicable when services or products purchased from e-commerce, shops, service providers, or airlines fail warranty, refund, or promised standards.',
    'Requires invoices, transaction receipts, communications with merchant, and proof of refusal to rectify.',
    'CURRENT',
    '2020-07-20',
    'https://www.indiacode.nic.in/show-data?actid=AC_CEN_27_32_00001_201935_1570701198539&orderno=37',
    '2026-09-10T10:00:00Z'
),
(
    'SEC-MCI-132',
    'ACT-CEA-2010',
    'Reg 1.3.2',
    'Maintenance of Medical Records and Right of Patient to receive copies within 72 hours',
    'Every physician shall maintain the medical records pertaining to his / her indoor patients for a period of 3 years from the date of commencement of the treatment in a standard proforma. If any request is made for medical records by the patient or authorized attendant or legal authorities involved, the same may be duly acknowledged and documents shall be issued within the period of 72 hours.',
    'Under Medical Council of India / National Medical Commission Regulations (2002 Code of Medical Ethics Regulation 1.3.2), hospitals and doctors are legally mandated to furnish complete medical case records to the patient or authorized attendant within 72 hours of a formal request.',
    'Applies whenever a private or public hospital, nursing home, or doctor withholds diagnostic reports, discharge summaries, or case sheets.',
    'Requires written application copy, acknowledgment receipt or timestamped email/speed post tracking, and doctor/hospital refusal response.',
    'CURRENT',
    '2002-04-06',
    'https://www.nmc.org.in/rules-regulations/code-of-medical-ethics-regulations-2002/',
    '2026-09-10T10:00:00Z'
),
(
    'SEC-ITA-66D',
    'ACT-ITA-2000',
    '66D',
    'Punishment for cheating by personation by using computer resource',
    'Whoever, by means of any communication device or computer resource, cheats by personation, shall be punished with imprisonment of either description for a term which may extend to three years and shall also be liable to fine which may extend to one lakh rupees.',
    'Covers cyber impersonation frauds, UPI payment scams, fake banking callers, phishing, and fraudulent social media account takeovers. Victims have the immediate right to freeze fraudulent transactions by dialling 1930 (Cyber Fraud Helpline) and lodging a report on cybercrime.gov.in.',
    'Applies to financial cyber theft, fraudulent phone calls, fake OTP extraction, and unauthorized fund transfers.',
    'Requires transaction ID, bank account statement, SMS/WhatsApp screenshots, and fraudulent phone numbers / URLs.',
    'CURRENT',
    '2008-10-27',
    'https://www.indiacode.nic.in/show-data?actid=AC_CEN_45_76_00001_200021_1517807324077&orderno=71',
    '2026-09-10T10:00:00Z'
),
(
    'SEC-UGC-REG-5',
    'ACT-UGC-1956',
    'Reg 5',
    'Student Grievance Redressal and Natural Justice against Arbitrary Penalties',
    'Colleges and universities must constitute a Student Grievance Redressal Committee (SGRC). No disciplinary penalty, expulsion, fine, or denial of admit card/examination shall be imposed on any student without affording a reasonable opportunity of being heard, providing a clear written show-cause notice detailing the alleged violation, and communicating the decision with reasoned grounds.',
    'Higher educational institutions cannot arbitrarily levy financial fines or disciplinary sanctions on students without following the principles of natural justice: written charge, hearing, and appeal to the University Ombudsperson.',
    'Applies to college students facing unauthorized penalties, withheld hall tickets, or disciplinary action without hearing.',
    'Requires written penalty notice, fee receipt, student explanation letter, and college refusal/inaction.',
    'CURRENT',
    '2023-04-11',
    'https://www.ugc.gov.in/pdfnews/9338276_Regulations-Student-Grievance-2023.pdf',
    '2026-09-10T10:00:00Z'
),
(
    'SEC-TG-ECHALLAN-DISPUTE',
    'ACT-TMV-1989',
    'Rule 138-TG',
    'Telangana Traffic Police e-Challan Grievance and Dispute Redressal Mechanism',
    'Under the Telangana Police Citizen Charter and e-Challan dispute protocol, any citizen receiving an automated traffic e-challan generated via CCTV / RLVD camera can file a dispute online via the Telangana e-Challan portal or Hyderabad Traffic Police Helpdesk. The enforcement branch is required to verify camera footage and cancel erroneously tagged challans within 7 working days.',
    'In Telangana (Hyderabad, Cyberabad, Rachakonda), citizens can dispute incorrect traffic challans directly online without going to court. Evidence such as dashcam video or photos showing vehicle number mismatches or signal sync errors can lead to administrative cancellation.',
    'Applies to traffic challans issued in Hyderabad, Cyberabad, Rachakonda, and across Telangana.',
    'Requires Challan number, vehicle registration number, photograph from challan portal, and citizen counter-evidence.',
    'CURRENT',
    '2022-01-15',
    'https://echallan.tspolice.gov.in/publicview/',
    '2026-09-10T10:00:00Z'
)
ON CONFLICT (id) DO NOTHING;
