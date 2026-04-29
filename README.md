# Election Education Process App

An accessible, secure, and informative platform to help citizens understand electoral processes, voting rights, and civic responsibilities.

## Architecture

- **Frontend:** React (Vite + TS) with Vanilla CSS (focusing on premium, responsive design, animations, and high accessibility). Google Maps API, Firebase Auth.
- **Backend:** Python (FastAPI) deployed via Google Cloud Run. Uses Vertex AI (Gemini) for a civic assistant, Google Cloud Translation, and Firebase Admin SDK.
- **Database:** Firestore.
- **Authentication:** Firebase Auth (Google OAuth).

## Setup & Running Locally

### Prerequisites
- Node.js (v18+)
- Python 3.10+
- Google Cloud Platform account with Vertex AI, Translation, and Maps APIs enabled
- Firebase project setup

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. Setup variables in `.env` (use `.env.example` as a template).
4. `npm run dev` to start Vite server.

### Backend Setup
1. `cd backend`
2. `python -m venv venv`
3. `.\venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
4. `pip install -r requirements.txt`
5. Place Firebase Admin JSON credential in backend root. Setup `.env` vars.
6. `uvicorn app.main:app --reload`

## Testing
- **Frontend**: `npm run test` (Jest - to be added) and accessibility via Axe.
- **Backend**: `pytest`

## License
MIT
