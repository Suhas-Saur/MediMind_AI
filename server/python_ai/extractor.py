"""
MediMind AI - Document Processing & Extraction Engine
Extracts numerical clinical biomarkers, measurement units, and reference ranges
from PDF documents and OCR-scanned laboratory reports.
"""

import re
import json
import sys

# Standard clinical assay reference patterns
ASSAY_PATTERNS = [
    {
        "name": "Vitamin D (25-OH)",
        "category": "vitamins",
        "regex": r"(?:vitamin\s*d|25-?(?:oh|hydroxy)?\s*vit(?:amin)?\s*d)[^\d]*(\d+(?:\.\d+)?)\s*(ng/m[lL]|nmol/[lL])",
        "default_unit": "ng/mL",
        "ref_min": 30.0,
        "ref_max": 100.0,
        "ref_text": "30.0 - 100.0 ng/mL"
    },
    {
        "name": "Vitamin B12",
        "category": "vitamins",
        "regex": r"(?:vitamin\s*b-?12|cobalamin)[^\d]*(\d+(?:\.\d+)?)\s*(pg/m[lL]|pmol/[lL])",
        "default_unit": "pg/mL",
        "ref_min": 211.0,
        "ref_max": 911.0,
        "ref_text": "211 - 911 pg/mL"
    },
    {
        "name": "Fasting Blood Sugar (FBS)",
        "category": "blood_sugar",
        "regex": r"(?:fasting\s*(?:blood\s*)?glucose|fasting\s*sugar|fbs)[^\d]*(\d+(?:\.\d+)?)\s*(mg/d[lL]|mmol/[lL])",
        "default_unit": "mg/dL",
        "ref_min": 70.0,
        "ref_max": 99.0,
        "ref_text": "70 - 99 mg/dL"
    },
    {
        "name": "HbA1c",
        "category": "blood_sugar",
        "regex": r"(?:hba1c|glycated\s*hemoglobin|a1c)[^\d]*(\d+(?:\.\d+)?)\s*%",
        "default_unit": "%",
        "ref_min": 4.0,
        "ref_max": 5.6,
        "ref_text": "4.0 - 5.6 %"
    },
    {
        "name": "Total Cholesterol",
        "category": "lipids",
        "regex": r"(?:total\s*cholesterol|cholesterol,\s*total)[^\d]*(\d+(?:\.\d+)?)\s*(mg/d[lL]|mmol/[lL])",
        "default_unit": "mg/dL",
        "ref_min": 125.0,
        "ref_max": 200.0,
        "ref_text": "< 200 mg/dL"
    },
    {
        "name": "Triglycerides",
        "category": "lipids",
        "regex": r"(?:triglycerides|trigs)[^\d]*(\d+(?:\.\d+)?)\s*(mg/d[lL]|mmol/[lL])",
        "default_unit": "mg/dL",
        "ref_min": 0.0,
        "ref_max": 150.0,
        "ref_text": "< 150 mg/dL"
    },
    {
        "name": "Serum Creatinine",
        "category": "renal",
        "regex": r"(?:serum\s*creatinine|creatinine)[^\d]*(\d+(?:\.\d+)?)\s*(mg/d[lL]|umol/[lL])",
        "default_unit": "mg/dL",
        "ref_min": 0.70,
        "ref_max": 1.30,
        "ref_text": "0.70 - 1.30 mg/dL"
    },
    {
        "name": "TSH",
        "category": "thyroid",
        "regex": r"(?:tsh|thyroid\s*stimulating\s*hormone)[^\d]*(\d+(?:\.\d+)?)\s*(uIU/m[lL]|mIU/[lL])",
        "default_unit": "mIU/L",
        "ref_min": 0.45,
        "ref_max": 4.50,
        "ref_text": "0.45 - 4.50 mIU/L"
    }
]

def extract_parameters_from_text(raw_text: str):
    """Parses raw OCR or PDF text into structured JSON health parameters."""
    extracted = []
    
    for pattern in ASSAY_PATTERNS:
        match = re.search(pattern["regex"], raw_text, re.IGNORECASE)
        if match:
            value = float(match.group(1))
            unit = match.group(2) if len(match.groups()) > 1 and match.group(2) else pattern["default_unit"]
            
            # Risk determination
            risk_level = "normal"
            status_label = "Normal"
            if pattern["ref_max"] and value > pattern["ref_max"]:
                risk_level = "high" if value > pattern["ref_max"] * 1.3 else "moderate"
                status_label = "Significantly High" if value > pattern["ref_max"] * 1.3 else "Elevated"
            elif pattern["ref_min"] and value < pattern["ref_min"]:
                risk_level = "high" if value < pattern["ref_min"] * 0.5 else "moderate"
                status_label = "Severe deficiency" if value < pattern["ref_min"] * 0.5 else "Low"
                
            extracted.append({
                "name": pattern["name"],
                "category": pattern["category"],
                "value": value,
                "unit": unit,
                "referenceRange": {
                    "min": pattern["ref_min"],
                    "max": pattern["ref_max"],
                    "text": pattern["ref_text"],
                    "unit": unit
                },
                "riskLevel": risk_level,
                "statusLabel": status_label
            })
            
    return extracted

if __name__ == "__main__":
    sample_text = """
    QUEST DIAGNOSTICS CLINICAL REPORT
    Patient: Johnathan Miller, 42 M
    Date: 2026-10-24
    Vitamin D, 25-Hydroxy: 7.9 ng/mL (Reference: 30.0 - 100.0 ng/mL)
    Vitamin B12: 192 pg/mL (Reference: 211 - 911 pg/mL)
    Fasting Glucose: 108 mg/dL (Reference: 70 - 99 mg/dL)
    HbA1c: 5.9 % (Reference: 4.0 - 5.6 %)
    Total Cholesterol: 218 mg/dL (Reference: < 200 mg/dL)
    Triglycerides: 192 mg/dL (Reference: < 150 mg/dL)
    Serum Creatinine: 0.92 mg/dL (Reference: 0.70 - 1.30 mg/dL)
    TSH: 2.15 mIU/L (Reference: 0.45 - 4.50 mIU/L)
    """
    results = extract_parameters_from_text(sample_text)
    print(json.dumps(results, indent=2))
