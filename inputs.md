# Sample Test Inputs for Heart Disease Prediction

These are 10 different patient profiles you can use to test the CardioAI system. They represent various risk levels and demographics.

---

## 1. Low Risk - Young Healthy Male

| Field | Value |
|-------|-------|
| **Name** | Rahul Kumar |
| **Age** | 28 |
| **Gender** | Male |
| **Blood Pressure** | 118 |
| **Cholesterol** | 175 |
| **Blood Sugar** | Normal |
| **Chest Pain** | No pain |
| **Max Heart Rate** | 175 |
| **Exercise Pain** | No |
| **Heart Rhythm** | Normal |
| **Stress Level** | 0 |
| **Heart Response** | Healthy |
| **Blood Vessels** | Clear |
| **Blood Flow** | Normal |

**Expected Result**: Low Risk (~20-35%)

---

## 2. Low Risk - Young Healthy Female

| Field | Value |
|-------|-------|
| **Name** | Priya Sharma |
| **Age** | 32 |
| **Gender** | Female |
| **Blood Pressure** | 115 |
| **Cholesterol** | 180 |
| **Blood Sugar** | Normal |
| **Chest Pain** | No pain |
| **Max Heart Rate** | 168 |
| **Exercise Pain** | No |
| **Heart Rhythm** | Normal |
| **Stress Level** | 0 |
| **Heart Response** | Healthy |
| **Blood Vessels** | Clear |
| **Blood Flow** | Normal |

**Expected Result**: Low Risk (~15-30%)

---

## 3. Moderate Risk - Middle-aged Male with High Cholesterol

| Field | Value |
|-------|-------|
| **Name** | Venkat Rao |
| **Age** | 52 |
| **Gender** | Male |
| **Blood Pressure** | 138 |
| **Cholesterol** | 265 |
| **Blood Sugar** | High |
| **Chest Pain** | Unusual discomfort |
| **Max Heart Rate** | 142 |
| **Exercise Pain** | No |
| **Heart Rhythm** | Minor issue |
| **Stress Level** | 1.2 |
| **Heart Response** | Concern |
| **Blood Vessels** | Clear |
| **Blood Flow** | Normal |

**Expected Result**: Moderate Risk (~45-60%)

---

## 4. Moderate Risk - Older Female with Blood Pressure Issues

| Field | Value |
|-------|-------|
| **Name** | Lakshmi Devi |
| **Age** | 58 |
| **Gender** | Female |
| **Blood Pressure** | 145 |
| **Cholesterol** | 220 |
| **Blood Sugar** | Normal |
| **Chest Pain** | Non-heart related |
| **Max Heart Rate** | 135 |
| **Exercise Pain** | No |
| **Heart Rhythm** | Normal |
| **Stress Level** | 0.8 |
| **Heart Response** | Concern |
| **Blood Vessels** | 1 affected |
| **Blood Flow** | Normal |

**Expected Result**: Moderate Risk (~40-55%)

---

## 5. High Risk - Senior Male with Multiple Issues

| Field | Value |
|-------|-------|
| **Name** | Krishnan Pillai |
| **Age** | 67 |
| **Gender** | Male |
| **Blood Pressure** | 160 |
| **Cholesterol** | 290 |
| **Blood Sugar** | High |
| **Chest Pain** | Pain during activity |
| **Max Heart Rate** | 115 |
| **Exercise Pain** | Yes |
| **Heart Rhythm** | Minor issue |
| **Stress Level** | 2.5 |
| **Heart Response** | Attention |
| **Blood Vessels** | 2 affected |
| **Blood Flow** | Reduced |

**Expected Result**: High Risk (~70-85%)

---

## 6. High Risk - Senior Female with Chest Pain

| Field | Value |
|-------|-------|
| **Name** | Kamala Menon |
| **Age** | 63 |
| **Gender** | Female |
| **Blood Pressure** | 155 |
| **Cholesterol** | 270 |
| **Blood Sugar** | Normal |
| **Chest Pain** | Pain during activity |
| **Max Heart Rate** | 120 |
| **Exercise Pain** | Yes |
| **Heart Rhythm** | Enlarged |
| **Stress Level** | 3.0 |
| **Heart Response** | Attention |
| **Blood Vessels** | 3+ affected |
| **Blood Flow** | Limited |

**Expected Result**: High Risk (~75-90%)

---

## 7. Moderate Risk - Athletic Male with Family History Concerns

| Field | Value |
|-------|-------|
| **Name** | Arun Nair |
| **Age** | 45 |
| **Gender** | Male |
| **Blood Pressure** | 128 |
| **Cholesterol** | 235 |
| **Blood Sugar** | Normal |
| **Chest Pain** | Unusual discomfort |
| **Max Heart Rate** | 155 |
| **Exercise Pain** | No |
| **Heart Rhythm** | Normal |
| **Stress Level** | 0.5 |
| **Heart Response** | Healthy |
| **Blood Vessels** | 1 affected |
| **Blood Flow** | Reduced |

**Expected Result**: Moderate Risk (~40-55%)

---

## 8. Low Risk - Healthy Vegetarian Female

| Field | Value |
|-------|-------|
| **Name** | Ananya Krishnan |
| **Age** | 38 |
| **Gender** | Female |
| **Blood Pressure** | 112 |
| **Cholesterol** | 165 |
| **Blood Sugar** | Normal |
| **Chest Pain** | No pain |
| **Max Heart Rate** | 162 |
| **Exercise Pain** | No |
| **Heart Rhythm** | Normal |
| **Stress Level** | 0 |
| **Heart Response** | Healthy |
| **Blood Vessels** | Clear |
| **Blood Flow** | Normal |

**Expected Result**: Low Risk (~15-25%)

---

## 9. High Risk - Diabetic Overweight Male

| Field | Value |
|-------|-------|
| **Name** | Suresh Babu |
| **Age** | 55 |
| **Gender** | Male |
| **Blood Pressure** | 148 |
| **Cholesterol** | 280 |
| **Blood Sugar** | High |
| **Chest Pain** | Unusual discomfort |
| **Max Heart Rate** | 125 |
| **Exercise Pain** | Yes |
| **Heart Rhythm** | Minor issue |
| **Stress Level** | 2.0 |
| **Heart Response** | Concern |
| **Blood Vessels** | 2 affected |
| **Blood Flow** | Reduced |

**Expected Result**: High Risk (~65-80%)

---

## 10. Borderline Case - Middle-aged Female

| Field | Value |
|-------|-------|
| **Name** | Meera Gupta |
| **Age** | 48 |
| **Gender** | Female |
| **Blood Pressure** | 130 |
| **Cholesterol** | 210 |
| **Blood Sugar** | Normal |
| **Chest Pain** | Non-heart related |
| **Max Heart Rate** | 145 |
| **Exercise Pain** | No |
| **Heart Rhythm** | Normal |
| **Stress Level** | 0.6 |
| **Heart Response** | Concern |
| **Blood Vessels** | Clear |
| **Blood Flow** | Normal |

**Expected Result**: Borderline (~45-55%)

---

## Quick Reference - Field Mappings

| UI Label | Technical Field | Options |
|----------|-----------------|---------|
| Chest Pain | cp | 0=Activity pain, 1=Unusual, 2=Non-heart, 3=None |
| Blood Sugar | fbs | 0=Normal, 1=High |
| Heart Rhythm | restecg | 0=Normal, 1=Minor, 2=Enlarged |
| Exercise Pain | exang | 0=No, 1=Yes |
| Heart Response | slope | 0=Attention, 1=Concern, 2=Healthy |
| Blood Vessels | ca | 0=Clear, 1-3=Affected count |
| Blood Flow | thal | 1=Reduced fixable, 2=Normal, 3=Limited |
