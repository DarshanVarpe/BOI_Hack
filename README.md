# FraudOS - Real-Time Financial Fraud & Mule Account Detection

**Submission for the Bank of India (BOI) AI/ML Hackathon**

## 🏆 Problem Statement
*Developing a solution having AI/ML capabilities for detecting suspicious transactions and mule accounts by ingesting financial transactions and/or fraud monitoring solution alerts and/or Transaction monitoring system alerts and govt cyber fraud alerts/tickets and preventing circulation of fraudulent proceeds through mule accounts. This solution should consume real-time regulatory inputs/feeds and cross-channel bank data.*

## 🚀 The Solution: FraudOS
FraudOS is an end-to-end, real-time investigation and detection platform designed to move banks from reactive fraud monitoring to proactive, explainable AI-driven intervention. 

### Key Features
1. **Real-Time Alert Ingestion Dashboard**: Processes cross-channel data (UPI, IMPS, Cards, NEFT) and presents flagged transactions to investigators instantly via a highly intuitive, OS-style web interface.
2. **Explainable AI (XAI) with SHAP**: We don't just use a "black box" model. Every flagged transaction includes a SHAP (SHapley Additive exPlanations) chart to provide mathematical, regulatory-compliant proof of exactly *why* an anomaly was detected.
3. **Mule Account Network Graphing**: Instead of stopping at the first transaction, FraudOS uses Graph Intelligence to expose 2nd and 3rd hop money flows (Fan-Out/Fan-In), uncovering the entire criminal mule ring.
4. **Auto-Drafting SAR (FIU-IND Compliance)**: A single-click feature that auto-generates the mandatory Suspicious Activity Report required by the Indian government (FIU-IND), saving human investigators ~20 minutes per case.
5. **AI Copilot (Agent Rahul)**: A generative AI assistant that summarizes complex ML logs and anomalies into plain English narratives for quick decision-making.

## 🛠️ Technology Stack
- **Frontend**: React.js, Vite, React-Force-Graph (Network Visualizations)
- **Backend/ML Engine**: FastAPI, Python, XGBoost, Isolation Forest
- **Graph Intelligence**: Neo4j (Architecture)

## 💻 How to Run Locally

### 1. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Navigate to `http://localhost:5173` to view the Investigation Dashboard.

### 2. Start the Backend API
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## 👥 Team
- **Darshan**
- **Utkarsh**
- **Vidhi**
- **Mahesh**
