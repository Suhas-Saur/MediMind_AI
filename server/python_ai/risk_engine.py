"""
MediMind AI - Clinical Risk Prediction & LLM Summarizer Engine
Analyzes extracted biomarkers and generates diagnostic risk flags,
implications, and recommendations.
"""

import json

def analyze_health_risk_factors(parameters):
    risks = []
    
    param_dict = {p.get("name", "").lower(): p for p in parameters}
    
    # Check HbA1c
    for k, v in param_dict.items():
        if "hba1c" in k and v.get("value", 0) >= 5.7:
            risks.append({
                "title": "High Probability of Pre-Diabetes based on HbA1c",
                "severity": "high" if v.get("value") >= 6.5 else "moderate",
                "measuredValue": f"{v.get('value')}%",
                "referenceRange": "Normal: < 5.7%",
                "reason": "Elevated glycated hemoglobin reflects persistent glucose elevation over 90-120 days.",
                "implications": "Progressive insulin resistance and endothelial stress.",
                "doctorConsultRecommended": True
            })
            
    # Check Vitamin D
    for k, v in param_dict.items():
        if "vitamin d" in k and v.get("value", 0) < 20.0:
            is_severe = v.get("value", 0) < 10.0
            risks.append({
                "title": "Severe Vitamin D Deficiency" if is_severe else "Vitamin D Insufficiency",
                "severity": "high" if is_severe else "moderate",
                "measuredValue": f"{v.get('value')} ng/mL",
                "referenceRange": "Optimal: 30.0 - 100.0 ng/mL",
                "reason": "Serum 25-hydroxyvitamin D is critically below physiologic sufficiency requirements.",
                "implications": "Reduced intestinal calcium absorption, musculoskeletal fatigue, bone demineralization.",
                "doctorConsultRecommended": True
            })

    return risks

if __name__ == "__main__":
    sample_params = [
        {"name": "Vitamin D (25-OH)", "value": 7.9},
        {"name": "HbA1c", "value": 5.9}
    ]
    print(json.dumps(analyze_health_risk_factors(sample_params), indent=2))
