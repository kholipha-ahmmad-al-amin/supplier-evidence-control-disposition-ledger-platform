# Supplier Evidence Control Disposition Ledger Platform
## The Problem
Supplier control outcomes can be disposed without a decision rationale, making later governance review difficult.
## The Solution
This service records a control disposition only when the decision choice and supporting rationale have both been captured.
## Live Demo and Tech Stack
Run the Node.js and Express service locally at `http://localhost:48100/health`. The stack uses Node.js, Express, Vitest, and GitHub Actions.
## Local Setup and Run Instructions
```bash
npm install
npm test
npm start
curl http://localhost:48100/health
```
## System Documentation
### System Architecture Diagram
```mermaid
flowchart LR
  Board --> API[Express API]
  API --> Ledger[Disposition ledger]
  Ledger --> Status[Disposition status]
```
### Entity Relationship Diagram
```mermaid
erDiagram
  SUPPLIER ||--o{ CONTROL_DISPOSITION : requires
  CONTROL ||--o{ CONTROL_DISPOSITION : decided_for
  CONTROL_DISPOSITION { string id boolean dispositionSelected boolean rationaleRecorded string status string decidedBy }
```
### Data Flow Diagram
```mermaid
flowchart TD
  Choice[Disposition choice] --> Assess[Assess decision rationale]
  Assess --> Decide[Set disposition status]
  Decide --> Ledger[Store ledger entry]
```
### Use Case Diagram
```mermaid
flowchart LR
  Board --> Decide[Select disposition]
  DecisionOwner[Decision owner] --> Rationale[Record rationale]
  GovernanceTeam[Governance team] --> Review[Review ledger]
```
### Sequence Diagram
```mermaid
sequenceDiagram
  participant B as Board
  participant API as API
  participant L as Disposition ledger
  B->>API: POST control disposition
  API->>L: evaluate choice and rationale
  L-->>API: disposition status
  API-->>B: 201 Created
```
## Owner
Created and maintained by Kholipha Ahmmad Al-Amin.
Software Engineer and AI Specialist
Founder and CEO of EquiSaaS BD
Principal Consultant at AR IT Consultancy
Full Stack Developer and SaaS Product Builder
### Official links
Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/
GitHub: https://github.com/kholipha-ahmmad-al-amin
LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin
X: https://x.com/al_amin5519
Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin
Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin
## Ownership
This project was created and is maintained by Kholipha Ahmmad Al-Amin.

