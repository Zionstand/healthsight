// SafeCare Assessment Questions organized by section
// Based on the Laravel SafecareAssessment model

export interface SafeCareQuestion {
  id: string;
  label: string;
  field: string;
}

export interface SafeCareSection {
  id: string;
  title: string;
  questions: SafeCareQuestion[];
}

export const safeCareQuestions: SafeCareSection[] = [
  {
    id: "governance",
    title: "1. Governance and Management",
    questions: [
      { id: "1.1", label: "Organogram", field: "Organogram" },
      { id: "1.2", label: "Strategic plan, mission & operational plan", field: "Strategic_plan_mission_operational_plan" },
      { id: "1.3", label: "Healthcare organization leader", field: "Healthcare_organization_leader" },
      { id: "1.4", label: "Care and Services", field: "Care_and_Services" },
      { id: "1.5", label: "Qualified supply chain manager", field: "Qualified_supply_chain_manager" },
      { id: "1.6", label: "Organizational quality structure", field: "Organizational_Q_structure" },
      { id: "1.7", label: "Books of accounts", field: "Books_of_accounts" },
      { id: "1.8", label: "Cash management", field: "Cash_management" },
      { id: "1.9", label: "Fixed asset register (FAR)", field: "Fixed_asset_register_FAR" },
      { id: "1.10", label: "Business and management processes", field: "Business_and_management_processes" },
    ],
  },
  {
    id: "hr",
    title: "2. Human Resources Management",
    questions: [
      { id: "2.1", label: "Staffing plan", field: "Staffing_plan" },
      { id: "2.2", label: "Performance review", field: "Performance_review" },
      { id: "2.3", label: "Staff job descriptions", field: "Staff_job_descriptions" },
      { id: "2.4", label: "Staff personnel files", field: "Staff_personnel_files" },
      { id: "2.5", label: "Credentialling", field: "Credentialling" },
      { id: "2.6", label: "Staff orientation", field: "Staff_orientation" },
      { id: "2.7", label: "Staff education and training", field: "Staff_education_and_training" },
    ],
  },
  {
    id: "patient_rights",
    title: "3. Patient and Family Rights and Access to Care",
    questions: [
      { id: "3.1", label: "Patient rights", field: "Patient_rights" },
      { id: "3.2", label: "Patients' privacy", field: "Patients_privacy" },
      { id: "3.3", label: "Patient and family health education", field: "Patient_and_family_health_education" },
      { id: "3.4", label: "Patient information", field: "Patient_information" },
      { id: "3.5", label: "Informed consent", field: "Informed_consent" },
      { id: "3.6", label: "Complaints process", field: "Complaints_process" },
      { id: "3.7", label: "Opening hours display", field: "Opening_hours_display" },
      { id: "3.8", label: "Signage", field: "Signage" },
      { id: "3.9", label: "Information about services and related fees", field: "Information_about_services_and_related_fees" },
    ],
  },
  {
    id: "information",
    title: "4. Management of Information",
    questions: [
      { id: "4.1", label: "HMIS", field: "HMIS" },
      { id: "4.2", label: "Internal data analysis meetings", field: "Internal_data_analysis_meetings" },
      { id: "4.3", label: "Patient record unique ID", field: "Patient_record_unique_ID" },
      { id: "4.4", label: "Patient record", field: "Patient_record" },
      { id: "4.5", label: "Health record checks", field: "Health_record_checks" },
      { id: "4.6", label: "Health record storage", field: "Health_record_storage" },
    ],
  },
  {
    id: "risk",
    title: "5. Risk Management",
    questions: [
      { id: "5.1", label: "Qualified risk manager", field: "Qualified_risk_manager" },
      { id: "5.2", label: "Risk management plan", field: "Risk_management_plan" },
      { id: "5.3", label: "Occupational Health & Safety (OHS)", field: "Occupational_Health_Safety_OHS" },
      { id: "5.4", label: "Security system", field: "Security_system" },
      { id: "5.5", label: "Fire fighting equipment", field: "Fire_fighting_equipment" },
      { id: "5.6", label: "IPC policies", field: "IPC_policies" },
      { id: "5.7", label: "Healthcare waste collection assets", field: "Healthcare_waste_collection_assets" },
    ],
  },
  {
    id: "outpatient",
    title: "6. Primary Healthcare (Outpatient) Services",
    questions: [
      { id: "6.1", label: "Number of staff", field: "Number_of_staff" },
      { id: "6.2", label: "OPD layout", field: "OPD_layout" },
      { id: "6.3", label: "Waiting area ventilation and cleanliness", field: "Waiting_area_ventilation_and_cleanliness" },
      { id: "6.4", label: "Sufficient consultation rooms", field: "Sufficient_consultation_rooms" },
      { id: "6.5", label: "Handwashing facilities", field: "Handwashing_facilities" },
      { id: "6.6", label: "PPE", field: "PPE" },
      { id: "6.7", label: "Sterilization equipment", field: "Sterilization_equipment" },
      { id: "6.8", label: "Processing sterile packs", field: "Processing_sterile_packs" },
      { id: "6.9", label: "Triage process", field: "Triage_process" },
      { id: "6.10", label: "Qualified staff for conducting assessments", field: "Qualified_staff_for_conducting_assessments" },
      { id: "6.11", label: "Guideline knowledge: Sexual Transmitted Infections (STI)", field: "Guideline_knowledge_Sexual_Transmitted_Infections_STI" },
      { id: "6.12", label: "Guideline knowledge: Rapid Diagnostic Tests (RDT)", field: "Guideline_knowledge_Rapid_Diagnostic_Tests_RDT" },
      { id: "6.13", label: "Malaria diagnostics", field: "Malaria_diagnostics" },
      { id: "6.14", label: "Minor surgery equipment", field: "Minor_surgery_equipment" },
      { id: "6.15", label: "Vital signs equipment", field: "Vital_signs_equipment" },
      { id: "6.16", label: "Resuscitation training", field: "Resuscitation_training" },
      { id: "6.17", label: "Emergency guidelines", field: "Emergency_guidelines" },
      { id: "6.18", label: "Emergency tray or trolley", field: "Emergency_tray_or_trolley" },
      { id: "6.19", label: "Oxygen supplies", field: "Oxygen_supplies" },
      { id: "6.20", label: "Referral organizations list", field: "Referral_organizations_list" },
      { id: "6.21", label: "Ambulance", field: "Ambulance" },
      { id: "6.22", label: "Contraceptive methods", field: "Contraceptive_methods" },
      { id: "6.23", label: "ANC guideline and checklist", field: "ANC_guideline_and_checklist" },
      { id: "6.24", label: "Delivery room and delivery bed", field: "Delivery_room_and_delivery_bed" },
      { id: "6.25", label: "Partograph", field: "Partograph" },
      { id: "6.26", label: "Neonatal resuscitation equipment", field: "Neonatal_resuscitation_equipment" },
      { id: "6.27", label: "Postnatal guidelines", field: "Postnatal_guidelines" },
      { id: "6.28", label: "Immunization/vaccination cards", field: "Immunization_vaccination_cards" },
      { id: "6.29", label: "Child growth monitoring", field: "Child_growth_monitoring" },
      { id: "6.30", label: "Health education: ORS", field: "Health_education_ORS" },
      { id: "6.31", label: "TB treatment guidelines", field: "TB_treatment_guidelines" },
      { id: "6.32", label: "VCT/PITC materials", field: "VCT_PITC_materials" },
      { id: "6.33", label: "Guidelines for ART", field: "Guidelines_for_ART" },
      { id: "6.34", label: "Qualified specialized staff", field: "Qualified_specialized_staff" },
      { id: "6.35", label: "Guidelines for cleaning and disinfection", field: "Guidelines_for_cleaning_and_disinfection" },
    ],
  },
  {
    id: "inpatient",
    title: "7. Inpatient Care",
    questions: [
      { id: "7.1", label: "Duty rosters", field: "Duty_rosters" },
      { id: "7.2", label: "Ward rounds and documentation", field: "Ward_rounds_and_documentation" },
      { id: "7.3", label: "Identification of patients", field: "Identification_of_patients" },
      { id: "7.4", label: "Adequate space and privacy", field: "Adequate_space_and_privacy" },
      { id: "7.5", label: "Beds, mattresses and linen", field: "Beds_mattresses_and_linen" },
      { id: "7.6", label: "Sufficient operational handwashing stations", field: "Sufficient_operational_handwashing_stations" },
      { id: "7.7", label: "Guidelines for handling infectious waste", field: "Guidelines_for_handling_infectious_waste" },
      { id: "7.8", label: "Vital signs monitoring", field: "Vital_signs_monitoring" },
      { id: "7.9", label: "Management of pain", field: "Management_of_pain" },
      { id: "7.10", label: "Protocol compliance", field: "Protocol_compliance" },
      { id: "7.11", label: "Resuscitation equipment", field: "Resuscitation_equipment" },
      { id: "7.12", label: "Guidelines for administering oxygen", field: "Guidelines_for_administering_oxygen" },
      { id: "7.13", label: "Patient identification", field: "Patient_identification" },
      { id: "7.14", label: "Guideline compliance", field: "Guideline_compliance" },
      { id: "7.15", label: "Patient and family education", field: "Patient_and_family_education" },
      { id: "7.16", label: "Mobility devices", field: "Mobility_devices" },
      { id: "7.17", label: "Discharge instructions", field: "Discharge_instructions" },
      { id: "7.18", label: "Policy for deceased patients", field: "Policy_for_deceased_patients" },
    ],
  },
  {
    id: "laboratory",
    title: "8. Laboratory Services",
    questions: [
      { id: "8.1", label: "Qualified laboratory manager", field: "Qualified_laboratory_manager" },
      { id: "8.2", label: "Sufficient laboratory staff", field: "Sufficient_laboratory_staff" },
      { id: "8.3", label: "Laboratory design", field: "Laboratory_design" },
      { id: "8.4", label: "Sufficient adequate Personal Protective Equipment (PPE)", field: "Sufficient_adequate_Personal_Protective_Equipment_PPE" },
      { id: "8.5", label: "Guidelines for handling infectious waste", field: "Guidelines_for_handling_infectious_waste_lab" },
      { id: "8.6", label: "Supplies for specimen collection", field: "Supplies_for_specimen_collection" },
      { id: "8.7", label: "Labelling of specimens", field: "Labelling_of_specimens" },
      { id: "8.8", label: "Assay SOPs", field: "Assay_SOPs" },
      { id: "8.9", label: "Sufficient laboratory equipment", field: "Sufficient_laboratory_equipment" },
      { id: "8.10", label: "Storage and labelling of reagents", field: "Storage_and_labelling_of_reagents" },
      { id: "8.11", label: "Internal Quality Controls (IQA)", field: "Internal_Quality_Controls_IQA" },
      { id: "8.12", label: "Result registration", field: "Result_registration" },
      { id: "8.13", label: "Referral register", field: "Referral_register" },
    ],
  },
  {
    id: "imaging",
    title: "9. Diagnostic Imaging Service",
    questions: [
      { id: "9.1", label: "Request forms", field: "Request_forms" },
    ],
  },
  {
    id: "medication",
    title: "10. Medication Management",
    questions: [
      { id: "10.1", label: "Qualified pharmacy manager", field: "Qualified_pharmacy_manager" },
      { id: "10.2", label: "Availability of medication", field: "Availability_of_medication" },
      { id: "10.3", label: "Guidelines for procurement of medication", field: "Guidelines_for_procurement_of_medication" },
      { id: "10.4", label: "Storage area safety", field: "Storage_area_safety" },
      { id: "10.5", label: "Medication labelling", field: "Medication_labelling" },
      { id: "10.6", label: "Prescription requirements", field: "Prescription_requirements" },
      { id: "10.7", label: "Dispensing area", field: "Dispensing_area" },
      { id: "10.8", label: "Medication labelling (dispensed)", field: "Medication_labelling_dispensed" },
      { id: "10.9", label: "Medication error reporting", field: "Medication_error_reporting" },
    ],
  },
  {
    id: "facility",
    title: "11. Facility Management Services",
    questions: [
      { id: "11.1", label: "Infrastructure healthcare organization", field: "Infrastructure_healthcare_organization" },
      { id: "11.2", label: "Maintenance backup services", field: "Maintenance_backup_services" },
      { id: "11.3", label: "Infrastructure inspections", field: "Infrastructure_inspections" },
      { id: "11.4", label: "Electrical power", field: "Electrical_power" },
      { id: "11.5", label: "Water supply", field: "Water_supply" },
      { id: "11.6", label: "Sewerage system", field: "Sewerage_system" },
      { id: "11.7", label: "Quality of toilets and washrooms", field: "Quality_of_toilets_and_washrooms" },
      { id: "11.8", label: "Equipment maintenance", field: "Equipment_maintenance" },
      { id: "11.9", label: "Medical gas and supplies", field: "Medical_gas_and_supplies" },
      { id: "11.10", label: "Vacuum suction equipment", field: "Vacuum_suction_equipment" },
      { id: "11.11", label: "ICT equipment", field: "ICT_equipment" },
    ],
  },
  {
    id: "support",
    title: "12. Support Services",
    questions: [
      { id: "12.1", label: "Laundry staff orientation", field: "Laundry_staff_orientation" },
      { id: "12.2", label: "Laundry area", field: "Laundry_area" },
      { id: "12.3", label: "Awareness of infection prevention and safety", field: "Awareness_of_infection_prevention_and_safety" },
      { id: "12.4", label: "Cleaning materials", field: "Cleaning_materials" },
      { id: "12.5", label: "Waste management", field: "Waste_management" },
    ],
  },
];

// Compliance options
export const complianceOptions = [
  { value: "Fully Compliant", label: "Fully Compliant", color: "green" },
  { value: "Partially Compliant", label: "Partially Compliant", color: "yellow" },
  { value: "Not Compliant", label: "Not Compliant", color: "red" },
  { value: "Not Applicable", label: "Not Applicable", color: "gray" },
];
