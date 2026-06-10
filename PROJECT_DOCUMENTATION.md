# Splitly — Collaborative Expense Sharing and Settlement Platform
## Complete Technical, Design & Academic Documentation
### Prepared for: MCA Final Year Project & Technical Developer Handover

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [Project Vision](#2-project-vision)
3. [Problem Statement](#3-problem-statement)
4. [Existing System Analysis](#4-existing-system-analysis)
5. [Proposed System](#5-proposed-system)
6. [Objectives](#6-objectives)
7. [Scope](#7-scope)
8. [Functional Requirements](#8-functional-requirements)
9. [Non-Functional Requirements](#9-non-functional-requirements)
10. [User Roles](#10-user-roles)
11. [Use Cases](#11-use-cases)
12. [User Stories](#12-user-stories)
13. [Business Rules](#13-business-rules)
14. [System Architecture](#14-system-architecture)
15. [High Level Design](#15-high-level-design)
16. [Low Level Design](#16-low-level-design)
17. [Component Architecture](#17-component-architecture)
18. [Database Design](#18-database-design)
19. [ER Diagram Description](#19-er-diagram-description)
20. [Class Diagram Description](#20-class-diagram-description)
21. [Sequence Diagram Description](#21-sequence-diagram-description)
22. [DFD Level 0](#22-dfd-level-0)
23. [DFD Level 1](#23-dfd-level-1)
24. [API Documentation](#24-api-documentation)
25. [Authentication Flow](#25-authentication-flow)
26. [Database Schema Documentation](#26-database-schema-documentation)
27. [Module Documentation](#27-module-documentation)
28. [Dashboard Logic Documentation](#28-dashboard-logic-documentation)
29. [Smart Debt Optimization Documentation](#29-smart-debt-optimization-documentation)
30. [Multiple Split Methods Documentation](#30-multiple-split-methods-documentation)
31. [Gamification Documentation](#31-gamification-documentation)
32. [Analytics Documentation](#32-analytics-documentation)
33. [Security Documentation](#33-security-documentation)
34. [JWT Authentication Documentation](#34-jwt-authentication-documentation)
35. [PostgreSQL Migration Documentation](#35-postgresql-migration-documentation)
36. [Testing Strategy](#36-testing-strategy)
37. [Test Cases](#37-test-cases)
38. [Sample Goa Trip Example](#38-sample-goa-trip-example)
39. [Deployment Guide](#39-deployment-guide)
40. [Configuration Guide](#40-configuration-guide)
41. [User Manual](#41-user-manual)
42. [Limitations](#42-limitations)
43. [Future Enhancements](#43-future-enhancements)
44. [Conclusion](#44-conclusion)
45. [References](#45-references)

---

## 1. Executive Summary

**Splitly** is a production-grade, collaborative expense splitting and debt settlement platform built on modern technologies. Designed to solve shared financial friction within hostel students, flatmates, travel groups, and work teams, the application automates expense tracking, optimizes transaction flows, and gamifies debt settlement to encourage timely payouts. 

Architecturally, Splitly leverages a decoupled client-server structure: a **React 18** and **Vite** Single Page Application (SPA) powered by **Tailwind CSS** and **Framer Motion**, and a robust REST API backend engineered with **Spring Boot 3.2** and **Java 21**. State management is handled client-side using **Zustand**, and JWT-based Spring Security regulates server-side auth. The application integrates a persistent **PostgreSQL** relational database in production while using an in-memory **H2 database** for testing. 

Key innovations include the **Smart Debt Optimization engine** based on a greedy matching algorithm (reducing $O(N^2)$ naive transaction complexes to at most $N-1$ optimal transfers) and a custom **Gamification Engine** that computes a user's **Trust Score** based on settlement streaks, payment timeliness, and category contribution.

---

## 2. Project Vision

The primary vision of Splitly is to eliminate the social friction and computational complexity associated with peer-to-peer and group expenses. Splitly aims to become a trusted financial utility that transforms expense sharing from a source of social awkwardness into an engaging, transparent, and optimized experience. By combining rigorous financial auditability with gaming mechanics (XP points, streaks, and badges), Splitly fosters a cooperative financial ecosystem for cohorts sharing housing, travel, or work activities.

---

## 3. Problem Statement

Peer-to-peer and group shared expenses suffer from three core challenges:
1. **Mathematical Inefficiency (Transaction Bloat):** In a group of $N$ people, if everyone logs separate expenses, the naive transaction count reaches a quadratic complexity of $O(N^2)$. For example, if Rahul owes Pritam, Pritam owes Sameer, and Sameer owes Rahul, they engage in redundant cash flows.
2. **Social Friction and Delayed Settlement:** Requesting payments creates awkwardness. In existing systems, there is no structural incentive or peer-recognized feedback to reward users who settle their debts on time, leading to delayed or forgotten payments.
3. **Data Loss and Lack of Transparency:** Many groups rely on transient methods (e.g., WhatsApp chat messages or paper notebooks) that are prone to data loss, lack validation safeguards, and fail to provide automated split methods (e.g., exact allocations, percentage allocations, and equal division).

---

## 4. Existing System Analysis

Modern practices for expense sharing fall into three categories:

| Method | Description | Structural Drawbacks |
| :--- | :--- | :--- |
| **Manual Logs (Notepad/WhatsApp)** | Writing expenses down manually or posting text messages in a group chat. | High human calculation error; zero aggregation; data easily lost. |
| **Spreadsheets (Excel/Google Sheets)** | Creating custom formulas in shared spreadsheets. | Tedious setup; requires spreadsheet proficiency; lacks automated settlement confirmation and notifications. |
| **Basic Splitters (e.g., early-stage tools)** | Commercial applications that record basic splits. | Require paid subscriptions for basic features; lacks debt optimization on free tiers; fails to provide gamification elements. |

---

## 5. Proposed System

Splitly addresses these shortcomings through a centralized, high-performance web platform:
- **Centralized Database (PostgreSQL):** Robust relational structure ensures all users, groups, expenses, and activities are persistently tracked and stored securely.
- **Smart Debt Optimization Engine:** A priority-queue-based greedy algorithm runs in $O(N \log N)$ time, identifying the minimum number of transactions to clear the net balance of the group.
- **Automated Split Strategies:** Support for EQUAL, EXACT, and PERCENTAGE split methods, equipped with validation rules to protect against rounding errors and inputs that do not sum to the total expense.
- **Gamification Mechanics:** Integrates user-specific statistics (UserStats) featuring an automated Trust Score, Streaks, and Badge awards (e.g., *Trusted Payer*, *Fast Settler*).
- **Two-Step Secure Settlement Workflow:** To prevent fraud, payments are submitted as `PROCESSING` by the debtor and must be explicitly `COMPLETED` by the creditor, keeping balances locked until confirmed.

---

## 6. Objectives

1. **Minimize Transaction Overhead:** Reduce cash transactions within a group to at most $N-1$ payments.
2. **Provide Real-Time Global and Group Analytics:** Deliver interactive charts (spending by categories, monthly trends) across all groups (Global) and within specific groups.
3. **Encourage On-Time Settlements:** Implement a gamified Trust Score (0-100 scale) that increases with prompt payments and declines with rejected confirmations.
4. **Enforce Input Integrity:** Implement strict validations for split allocations to ensure zero accounting discrepancies.
5. **Ensure High Availability and Responsive UI:** Build a fully responsive web portal optimized for mobile, tablet, and desktop viewports, featuring fluid micro-animations.

---

## 7. Scope

The scope of Splitly includes:
- **User Authentication Module:** JWT-based signup, login, and secure session management.
- **Group Management Module:** Create groups, invite members, view member roles, and track group activities.
- **Expense Logging Module:** Create, edit, and delete expenses under categories (Food, Travel, Rent, Utilities, Shopping, Other) using Equal, Exact, or Percentage splits.
- **Settlement Module:** Record payments, confirm or decline settlements, and calculate optimized debt flows.
- **Activity Log & Discussion Module:** Real-time messages within groups and audit feeds tracking actions (e.g., "Rahul added an expense").
- **Gamification Dashboard:** Display levels, XP, badges, streaks, and trust scores.
- **Analytics Dashboard:** Graphical reports using Recharts (monthly spending trends, category distribution).

---

## 8. Functional Requirements

### 1. User Management & Auth
- **REQ-1.1:** A user must be able to register using a full name, email, and password.
- **REQ-1.2:** A user must be able to log in and receive a secure, stateless JWT token.
- **REQ-1.3:** A user must be able to search for other registered users by email to add them to groups.

### 2. Group Management
- **REQ-2.1:** A user must be able to create a group with a name, description, and type (Hostel, Trip, Flatmates, College, Office).
- **REQ-2.2:** A user must be able to add other users as members of the group.
- **REQ-2.3:** Group members must have assigned roles (Admin, Member).

### 3. Expense Management
- **REQ-3.1:** A user must be able to log an expense by specifying a description, total amount, category, payer, and split type.
- **REQ-3.2:** The system must compute split shares dynamically based on EQUAL, EXACT, or PERCENTAGE methods.
- **REQ-3.3:** Users must be able to edit or delete existing expenses, triggering recalculations of balances.

### 4. Settlement & Debt Simplification
- **REQ-4.1:** The system must display naive and optimized debt graphs.
- **REQ-4.2:** A debtor must be able to flag a debt as paid (`PROCESSING`).
- **REQ-4.3:** The creditor must receive a notification and must be able to confirm (`COMPLETED`) or decline (`PENDING`) the settlement.

### 5. Gamification and Social Features
- **REQ-5.1:** The system must compute a Trust Score (40.0 to 100.0) based on on-time settlements, streak count, and expense contributions.
- **REQ-5.2:** The system must reward badges when users hit specific milestones (e.g., *Fast Settler* if settlements are paid within 72 hours).

---

## 9. Non-Functional Requirements

### 1. Security
- **NFR-1.1:** Passwords must be hashed using the **BCrypt** algorithm before database storage.
- **NFR-1.2:** All API endpoints (except authentication) must require a valid JWT bearer token in the `Authorization` header.
- **NFR-1.3:** Cross-Origin Resource Sharing (CORS) must restrict API access to approved domains.

### 2. Performance & Reliability
- **NFR-2.1:** Debt optimization execution time must scale at $O(N \log N)$ complexity and complete in under 5 milliseconds for groups of up to 100 members.
- **NFR-2.2:** Database queries must be optimized with appropriate indexes on foreign keys to maintain response times under 100ms.
- **NFR-2.3:** PostgreSQL database state must persist indefinitely across application service restarts.

### 3. Usability & UI/UX
- **NFR-3.1:** The application must support seamless toggling between Light Mode and Dark Mode.
- **NFR-3.2:** The layout must be fully responsive, collapsing menus on screen widths below 768px (mobile).
- **NFR-3.3:** Layout transitions must utilize hardware-accelerated animations (Framer Motion) to maintain a premium feel.

---

## 10. User Roles

### Admin (Group Creator)
- Can change group names and configurations.
- Can add or remove members from the group.
- Possesses full permissions to log, edit, and delete any group expenses.

### Member
- Can read group information, balance sheets, and optimization paths.
- Can log new expenses and edit/delete expenses they paid for.
- Can record settlements and approve/decline settlements where they are the recipient.
- Can post message board notices and participate in discussions.

---

## 11. Use Cases

```
                  +----------------------------------------------+
                  |               Splitly Platform               |
                  |                                              |
                  |   +------------------+                       |
                  |   |  Register / Log  |                       |
                  |   |      in User     |                       |
                  |   +--------+---------+                       |
                  |            ^                                 |
                  |            | (Requires Auth)                 |
                  |   +--------+---------+                       |
                  |   |   Create Group   |                       |
                  |   +--------+---------+                       |
                  |            ^                                 |
     +------+-+   |            |                                 |
     | User | |---+   +--------+---------+                       |
     +------+-+   |   |   Log Expense    |                      |
                  |   +--------+---------+                       |
                  |            ^                                 |
                  |            |                                 |
                  |   +--------+---------+   +---------------+   |
                  |   |Initiate Pay Flow |-->| Confirm Pay   |   |
                  |   +------------------+   +-------+-------+   |
                  |                                  ^           |
                  |                                  |           |
     +--------+   |                                  |           |
     |Creditor|---+----------------------------------+           |
     +--------+   |                                              |
                  +----------------------------------------------+
```

### Use Case: Log Expense
- **Actor:** User (Group Member)
- **Preconditions:** User is authenticated and belongs to the specified group.
- **Main Flow:**
  1. User clicks "Add Expense", specifies title, total amount, category, and payer.
  2. User selects the split method: Equal, Exact, or Percentage.
  3. User inputs split participants and their shares (amounts/percentages).
  4. System validates that the shares sum correctly to the total amount.
  5. System persists the expense, creates participant shares, logs group activity, and triggers the gamification engine.
- **Postconditions:** Group balances are recalculated; the payer receives XP/Contribution points.

---

## 12. User Stories

1. **As a PG Hosteller**, I want to split rent and utilities equally so that everyone pays an identical share without manual mathematical steps.
2. **As a Group Traveler**, I want the platform to automatically optimize our group's debts using a greedy algorithm so that we don't have to exchange 15 separate small venmo/UPI transfers at the end of the trip.
3. **As a Roommate**, I want to receive a confirmation request before my roommate's payment updates my balance, so that I can ensure the funds have actually cleared my bank account.
4. **As a Developer**, I want the backend database schema to persist in PostgreSQL rather than an in-memory storage, so that I don't lose my test setup every time I compile and restart the Spring Boot service.

---

## 13. Business Rules

1. **Balance Accounting Principle:** A user's net group balance is defined as:
   $$\text{Net Balance} = \text{Total Amount Paid} - \text{Total Allocated Share}$$
   - A positive net balance indicates the user is a **Creditor** (should receive money).
   - A negative net balance indicates the user is a **Debtor** (owes money).
2. **Input Partition Rule:** When recording an expense, the sum of split allocations must equal the total amount within a tolerance of $\pm 0.01$ (to handle remainder division).
3. **Anti-Farming Rule:** To prevent users from spamming dummy expenses to artificially inflate their trust score, the system enforces a maximum of **25 expense logs per user per group per day** that qualify for trust score improvements.
4. **Settlement Lock Rule:** Settlement records cannot be retroactively modified once transitioned to `COMPLETED`. A completed settlement permanently updates the balance sheets of both the payer and the receiver.

---

## 14. System Architecture

Splitly implements a modern **3-Tier Architecture** utilizing stateless REST controllers, service-based business processing, and transactional JPA repositories.

```
+---------------------------------------------------------------------------------+
|                               PRESENTATION LAYER                                |
|             React 18 SPA (Vite) | Tailwind CSS | Zustand | Recharts             |
+----------------------------------------+----------------------------------------+
                                         |
                                         | REST HTTP / JSON Requests
                                         v
+---------------------------------------------------------------------------------+
|                               APPLICATION LAYER                                 |
|                                                                                 |
|  +---------------------------------------------------------------------------+  |
|  |                             REST Controllers                              |  |
|  |     AuthController | GroupController | ExpenseController | etc.           |  |
|  +-------------------------------------+-------------------------------------+  |
|                                        |
|                                        v
|  +---------------------------------------------------------------------------+  |
|  |                              Service Layer                                |  |
|  |   SplitCalculationService | DebtOptimizationService | GamificationService |  |
|  +-------------------------------------+-------------------------------------+  |
|                                        |
|                                        v
|  +---------------------------------------------------------------------------+  |
|  |                       Spring Data JPA Repository                          |  |
|  |   UserRepository | GroupRepository | ExpenseRepository | etc.             |  |
|  +-------------------------------------+-------------------------------------+  |
+----------------------------------------+----------------------------------------+
                                         |
                                         | JDBC / SQL Queries
                                         v
+---------------------------------------------------------------------------------+
|                               DATA ACCESS LAYER                                 |
|                     PostgreSQL Database (splitly_db schema)                     |
+---------------------------------------------------------------------------------+
```

---

## 15. High Level Design

The high-level structure separates the concerns of security, domain logic, gamification, and mathematical calculations:

```mermaid
graph TD
    subgraph Client Application
        A[React SPA Web UI] -->|Axios Client| B(API Gateway / CORS Security)
    end

    subgraph Backend Spring Boot Application
        B --> C[Spring Security JWT Auth Filter]
        C --> D[Domain Controllers REST Endpoints]
        
        D --> E[Group & Expense Service]
        D --> F[Settlement & Optimization Service]
        D --> G[Gamification Processor]
        
        F -->|Invokes DSA Queue| H[Debt Optimization Algorithm]
        E -->|Strategy Pattern| I[Split Strategies: Equal/Exact/Pct]
        
        E --> J[JPA Repositories]
        F --> J
        G --> J
    end

    subgraph Relational Database
        J --> K[(PostgreSQL Database)]
    end
```

---

## 16. Low Level Design

### Design Patterns Used
1. **Strategy Pattern:** Implemented for split calculations. The interface `SplitStrategy` specifies a `compute(...)` method, which is implemented by `EqualSplitStrategy`, `ExactSplitStrategy`, and `PercentageSplitStrategy`.
2. **Observer Pattern / Event Listeners:** Used in the gamification system. When expenses are created or settlements are finished, Spring publishes a `GamificationEvent`. `GamificationProcessor` listens to these events asynchronously/transactionally and updates stats.
3. **Repository Pattern:** Abstract database operations utilizing Spring Data JPA repositories.

---

## 17. Component Architecture

### Frontend Directory Component Details
- `/components/ui/`: Contains atomic elements (buttons, inputs, badges, cards) styled with glassmorphism and subtle Framer Motion gestures.
- `/components/layouts/`: Provides the `AppLayout` with a responsive collapsible sidebar, top bar user info, and Light/Dark mode wrappers.
- `/store/`: Zustand stores for application state management:
  * `authStore.js`: Handles token persistence, login/logout, and user profile state.
  * `groupStore.js`: Manages group listings, current group selection, and balances.

### Backend Package Component Details
- `com.splitly.controller`: Exposes REST endpoints consuming and producing JSON DTOs.
- `com.splitly.service`: Houses transactional business processes.
- `com.splitly.repository`: Interfaces extending `JpaRepository` for ORM querying.
- `com.splitly.model`: Domain entities mapped to PostgreSQL database tables using Hibernate annotations.

---

## 18. Database Design

Splitly uses relational modeling to enforce data consistency. Cascading deletes are restricted on crucial entities to prevent data loss.

### Entity Properties List
- **User:** Root entity holding credentials and profiles.
- **Group:** Contains name, category type, and an owner (User).
- **GroupMember:** Junction table mapping Users to Groups with roles (ADMIN, MEMBER) and statuses (PENDING, ACTIVE).
- **Expense:** Details the transaction amount, payer, group reference, and split classification.
- **ExpenseParticipant:** Mapped user shares (amount and percentage) for each logged expense.
- **Settlement:** Records transfers between debtors and creditors.
- **Activity:** Audit log listing system actions.
- **Friend:** Relational mapping linking users as direct contacts.

---

## 19. ER Diagram Description

The database relationships are structured around users, groups, expenses, settlements, and stats.

```mermaid
erDiagram
    USERS ||--o{ GROUP_MEMBERS : registers
    USERS ||--o{ EXPENSES : pays_for
    USERS ||--o{ SETTLEMENTS : pays_or_receives
    USERS ||--o| USER_STATS : contains
    USERS ||--o{ USER_BADGES : earns
    USERS ||--o{ FRIENDS : is_friend_of

    GROUPS ||--o{ GROUP_MEMBERS : contains
    GROUPS ||--o{ EXPENSES : records
    GROUPS ||--o{ SETTLEMENTS : settles_within
    GROUPS ||--o{ ACTIVITIES : logs_actions
    GROUPS ||--o{ MESSAGES : discussions

    EXPENSES ||--o{ EXPENSE_PARTICIPANTS : distributes
    USERS ||--o{ EXPENSE_PARTICIPANTS : participates_in
```

### Key Relationships
- **User to Stats (1:1):** A user has exactly one `UserStats` record tracking gamified telemetry.
- **User to Badge (1:N):** A user can accumulate multiple `UserBadge` records.
- **Expense to Participant (1:N):** An expense has multiple shares mapped through `ExpenseParticipant`.
- **Group to Member (1:N):** Handled through `GroupMember` junction table, supporting composite/unique index rules.

---

## 20. Class Diagram Description

The class structure shows the object-oriented separation of concerns in the backend:

```mermaid
classDiagram
    class SplitStrategy {
        <<interface>>
        +getType() SplitType
        +compute(BigDecimal totalAmount, List<ParticipantDto> participants) List<ComputedShare>
    }
    
    class EqualSplitStrategy {
        +getType() EQUAL
        +compute(...) List<ComputedShare>
    }
    
    class ExactSplitStrategy {
        +getType() EXACT
        +compute(...) List<ComputedShare>
    }
    
    class PercentageSplitStrategy {
        +getType() PERCENTAGE
        +compute(...) List<ComputedShare>
    }

    SplitStrategy <|.. EqualSplitStrategy
    SplitStrategy <|.. ExactSplitStrategy
    SplitStrategy <|.. PercentageSplitStrategy

    class SplitCalculationService {
        -List<SplitStrategy> strategies
        +calculate(SplitType type, BigDecimal amount, List<ParticipantDto> participants) List<ComputedShare>
    }

    SplitCalculationService o--> SplitStrategy
```

---

## 21. Sequence Diagram Description

Logging a new expense and updating the group’s net balances follows this sequence:

```mermaid
sequenceDiagram
    actor User as Group Member
    participant UI as React UI (Axios)
    participant Ctrl as ExpenseController
    participant Val as SplitValidationService
    participant Calc as SplitCalculationService
    participant Persist as ExpenseRepository
    participant DB as PostgreSQL
    participant Event as Spring Event Publisher
    participant Game as GamificationProcessor

    User->>UI: Input Expense Details & Split Info
    UI->>Ctrl: POST /api/expenses (DTO)
    Ctrl->>Val: validate(SplitType, amount, participants)
    Note over Val: Ensure split matches total expense
    Val-->>Ctrl: Validation OK
    Ctrl->>Calc: calculate(SplitType, amount, participants)
    Calc-->>Ctrl: List<ComputedShare>
    
    Ctrl->>Persist: save(Expense Entity)
    Persist->>DB: INSERT INTO expenses / expense_participants
    DB-->>Persist: OK
    
    Ctrl->>Event: publish(GamificationEvent)
    Event-->>Game: Listen: onGamificationEvent(EXPENSE_CREATED)
    Note over Game: Update Trust Score & Group Stats
    Game->>DB: UPDATE user_stats (trustScore + contributionScore)
    
    Ctrl-->>UI: Return HTTP 201 (Created Expense)
    UI-->>User: Refresh Dashboard & Show XP Earned!
```

---

## 22. DFD Level 0

The Level 0 Data Flow Diagram (Context Diagram) establishes the boundaries of the Splitly application:

```
                  +-------------------------------------------------+
                  |                                                 |
                  |                SPLITLY SYSTEM                   |
                  |                                                 |
                  |   +-----------------------------------------+   |
                  |   |   - Authenticates user                  |   |
                  |   |   - Calculates splits                   |   |
                  |   |   - Optimizes debts                     |   |
                  |   |   - Gamifies interactions               |   |
                  |   +-----------------------------------------+   |
                  |                                                 |
                  +-------+---------------------------------+-------+
                          ^                                 ^
         User Credentials |                                 | Balance Sheets
         Expense Records  |                                 | Notifications
         Settlement Logs  v                                 v Audit Activity
                  +-------+-------+                 +-------+-------+
                  |  Group Member |                 | Group Admin   |
                  +---------------+                 +---------------+
```

---

## 23. DFD Level 1

The Level 1 DFD decomposes the system processes:

```
  +--------+   Credentials   +-----------+   Valid Auth   +-----------------+
  |  User  |---------------->| 1.0 Auth  |--------------->|  Users Table    |
  +--------+                 +-----------+                +-----------------+
      |
      | Group Data
      v
  +---------------+          +---------------+            +-----------------+
  | 2.0 Manage    |--------->| Write Group   |----------->|  Groups Table   |
  | Groups/Members|          +---------------+            +-----------------+
  +---------------+
      |
      | Expense Data
      v
  +---------------+          +---------------+            +-----------------+
  | 3.0 Record &  |--------->| Compute split |----------->| Expenses /      |
  | Validate split|          | & save shares |            | Participants Tab|
  +---------------+          +---------------+            +-----------------+
      |
      | Net Balances
      v
  +---------------+          +---------------+            +-----------------+
  | 4.0 Optimize  |--------->| PQ Greedy DSA |----------->| Read Balances / |
  | Debts         |          | calculations  |            | Settlements Tab |
  +---------------+          +---------------+            +-----------------+
      |
      | Process Payment
      v
  +---------------+          +---------------+            +-----------------+
  | 5.0 Settle &  |--------->| Trigger Event |----------->| Settlements /   |
  | Gamify        |          | and calculate |            | User Stats Tab  |
  |               |          | trust points  |            |                 |
  +---------------+          +---------------+            +-----------------+
```

---

## 24. API Documentation

All request and response models consume and produce `application/json`. Secured endpoints require `Authorization: Bearer <JWT_TOKEN>`.

### Auth Endpoint
- **POST `/api/auth/signup`**
  - *Description:* Create a new user account.
  - *Request Body:* `{ "fullName": "Rahul Patil", "email": "rahul@gmail.com", "password": "securepassword" }`
  - *Responses:* `201 Created` with User DTO, `400 Bad Request` if email is already registered.
- **POST `/api/auth/login`**
  - *Description:* Authenticate and receive a token.
  - *Request Body:* `{ "email": "rahul@gmail.com", "password": "securepassword" }`
  - *Responses:* `200 OK` with `{ "token": "jwt...", "fullName": "Rahul Patil", "email": "..." }`

### Group Endpoints
- **GET `/api/groups`**
  - *Description:* Get groups for the authenticated user.
  - *Responses:* `200 OK` with an array of Group DTOs.
- **POST `/api/groups`**
  - *Description:* Create a new group.
  - *Request Body:* `{ "name": "Goa Trip 2026", "type": "TRIP", "description": "Fun with hostel mates" }`
  - *Responses:* `201 Created` with Group details.
- **POST `/api/groups/{id}/invite`**
  - *Description:* Invite a user by email to join a group.
  - *Request Body:* `{ "email": "friend@gmail.com" }`
  - *Responses:* `200 OK`, `404 Not Found` if user doesn't exist.

### Expense Endpoints
- **POST `/api/expenses`**
  - *Description:* Log an expense with computed splits.
  - *Request Body:*
    ```json
    {
      "description": "Beach Dinner",
      "amount": 1200.00,
      "splitType": "EQUAL",
      "category": "FOOD",
      "groupId": 1,
      "paidById": 1,
      "participants": [
        { "userId": 1 },
        { "userId": 2 },
        { "userId": 3 }
      ]
    }
    ```
  - *Responses:* `201 Created` with computed shares.

### Settlement Endpoints
- **POST `/api/settlements/pay`**
  - *Description:* Initiate a payment.
  - *Request Body:* `{ "receiverId": 2, "amount": 400.00, "groupId": 1 }`
  - *Responses:* `200 OK` with Settlement status (`PROCESSING`).
- **POST `/api/settlements/confirm`**
  - *Description:* Confirm receipt of payment.
  - *Request Body:* `{ "settlementId": 5 }`
  - *Responses:* `200 OK` (Updates balances & triggers gamification awards).

---

## 25. Authentication Flow

Spring Security regulates stateless requests. Below is the workflow for JWT validation:

1. **Token Generation:** Upon login validation via `AuthenticationManager` using `BCryptPasswordEncoder`, a secure token is issued, carrying claims (Subject: User Email, Issued At, Expiry).
2. **Bearer Injection:** The React UI intercepts API calls via Axios and attaches the token: `headers.Authorization = 'Bearer ' + token`.
3. **Stateless Filter (`JwtAuthenticationFilter`):**
   * Intercepts the request.
   * Extracts the token from the header.
   * Checks expiration and signature validity using `Jwts.parser()`.
   * Queries user credentials, creates a `UsernamePasswordAuthenticationToken`, and injects it into the `SecurityContextHolder`.

---

## 26. Database Schema Documentation

Below are the detailed descriptions and SQL schema blueprints for PostgreSQL:

### 1. `users` Table
Stores basic user profiles.
- `id` (SERIAL PRIMARY KEY)
- `full_name` (VARCHAR(255), NOT NULL)
- `email` (VARCHAR(255), UNIQUE, NOT NULL)
- `password` (VARCHAR(255), NOT NULL) - *BCrypt encrypted*
- `avatar` (VARCHAR(255), NULL)
- `created_at` (TIMESTAMP, NOT NULL)

### 2. `groups` Table
Stores expense sharing groups.
- `id` (SERIAL PRIMARY KEY)
- `name` (VARCHAR(255), NOT NULL)
- `description` (TEXT)
- `type` (VARCHAR(50)) - *HOSTEL, TRIP, FLATMATES, COLLEGE, OFFICE*
- `created_by` (INTEGER, REFERENCES users(id))
- `created_at` (TIMESTAMP, NOT NULL)

### 3. `group_members` Table
Junction table with composite index constraints to prevent duplicate memberships.
- `id` (SERIAL PRIMARY KEY)
- `group_id` (INTEGER, REFERENCES groups(id) ON DELETE CASCADE)
- `user_id` (INTEGER, REFERENCES users(id) ON DELETE CASCADE)
- `role` (VARCHAR(50)) - *ADMIN, MEMBER*
- `status` (VARCHAR(50)) - *ACTIVE, PENDING*
- `joined_at` (TIMESTAMP)

### 4. `expenses` Table
Stores primary ledger details.
- `id` (SERIAL PRIMARY KEY)
- `group_id` (INTEGER, REFERENCES groups(id) ON DELETE CASCADE)
- `paid_by_id` (INTEGER, REFERENCES users(id))
- `amount` (NUMERIC(12,2), NOT NULL)
- `description` (VARCHAR(255), NOT NULL)
- `split_type` (VARCHAR(50)) - *EQUAL, EXACT, PERCENTAGE*
- `category` (VARCHAR(50)) - *FOOD, TRAVEL, RENT, UTILITIES, SHOPPING, OTHER*
- `created_at` (TIMESTAMP)

### 5. `expense_participants` Table
Stores the calculated share of each participant.
- `id` (SERIAL PRIMARY KEY)
- `expense_id` (INTEGER, REFERENCES expenses(id) ON DELETE CASCADE)
- `user_id` (INTEGER, REFERENCES users(id) ON DELETE CASCADE)
- `share_amount` (NUMERIC(12,2), NOT NULL)
- `share_percentage` (NUMERIC(5,2))

### 6. `settlements` Table
Tracks repayments and confirmation loops.
- `id` (SERIAL PRIMARY KEY)
- `group_id` (INTEGER, REFERENCES groups(id) ON DELETE CASCADE)
- `payer_id` (INTEGER, REFERENCES users(id))
- `receiver_id` (INTEGER, REFERENCES users(id))
- `amount` (NUMERIC(12,2), NOT NULL)
- `status` (VARCHAR(50)) - *PENDING, PROCESSING, COMPLETED*
- `created_at` (TIMESTAMP)
- `completed_at` (TIMESTAMP)

### 7. `user_stats` Table
Telemetry indicators driving the gamification engine.
- `user_id` (INTEGER PRIMARY KEY, REFERENCES users(id) ON DELETE CASCADE)
- `trust_score` (NUMERIC(5,2), DEFAULT 50.00)
- `streak_count` (INTEGER, DEFAULT 0)
- `longest_streak` (INTEGER, DEFAULT 0)
- `total_settlements` (INTEGER, DEFAULT 0)
- `on_time_settlements` (INTEGER, DEFAULT 0)
- `settlement_success_rate` (NUMERIC(5,2), DEFAULT 0.00)
- `contribution_score` (NUMERIC(7,2), DEFAULT 0.00)
- `last_settlement_date` (DATE)
- `last_calculated_at` (TIMESTAMP)

### 8. `user_badges` Table
Badges awarded to the user.
- `id` (SERIAL PRIMARY KEY)
- `user_id` (INTEGER, REFERENCES users(id) ON DELETE CASCADE)
- `badge_type` (VARCHAR(100), NOT NULL)
- `tier` (INTEGER, DEFAULT 1)
- `earned_at` (TIMESTAMP)
- `source_event` (VARCHAR(100))
- `metadata` (VARCHAR(255))

---

## 27. Module Documentation

The backend architecture is structured around clean object-oriented modules:

1. **Authentication Module (`com.splitly.security`):** Formulates security configurations, JWT filters, customized user details implementations, and BCrypt encryption contexts.
2. **Split Strategy Module (`com.splitly.split`):** Implements dynamic algorithms to distribute expenses under multiple formats and applies rules to prevent mathematical leakages.
3. **Debt Optimization Module (`com.splitly.algorithm`):** The algorithmic engine resolving balances into simplified payment paths.
4. **Gamification Module (`com.splitly.gamification`):** Intercepts transaction events to scale XP levels, update streaks, update trust indexes, and evaluate badge criteria.
5. **Analytics Module (`com.splitly.controller.AnalyticsController`):** Aggregates category spending summaries and trend values.

---

## 28. Dashboard Logic Documentation

The Dashboard provides a global overview of the user's finances across all active groups.

### Calculated Indicators
1. **My Spend:** Total expenses paid by the user globally.
   $$\text{My Spend} = \sum \text{expense.amount} \quad \text{where} \quad \text{expense.paidBy} = \text{currentUser}$$
2. **My Share:** Combined total of what the user has consumed across all expenses they participated in.
   $$\text{My Share} = \sum \text{participant.shareAmount} \quad \text{where} \quad \text{participant.user} = \text{currentUser}$$
3. **To Receive (Net Creditor Balance):** Total amount other users owe this user across all groups.
4. **I Owe (Net Debtor Balance):** Total amount this user owes other users.
5. **Net Balance:** The global financial position of the user.
   $$\text{Net Balance} = \text{To Receive} - \text{I Owe}$$

---

## 29. Smart Debt Optimization Documentation

### Problem Concept
In a group of size $N$, the direct transaction graph has a worst-case edge count of $O(N^2)$. If user $A$ owes $B$ \$10, and $B$ owes $C$ \$10, the network should collapse these relationships into a single transaction: $A$ pays $C$ \$10.

### The Greedy Algorithm
The optimization algorithm maps users' net balances and settles them using two priority queues (Heaps):
1. **Creditors Heap (Max-Heap):** Sorted in descending order of positive net balance (users owed the most).
2. **Debtors Heap (Max-Heap by Absolute Debt):** Sorted in descending order of negative net balance (users owing the most).

#### Execution Steps:
1. Fetch all members and calculate their net balance ($\sum \text{Paid} - \sum \text{Share}$).
2. Filter out members with a net balance of zero.
3. Push positive balances onto the `creditors` heap, and the absolute values of negative balances onto the `debtors` heap.
4. While both heaps are not empty:
   - Pop the largest creditor ($C$) and the largest debtor ($D$).
   - Compute the settlement amount:
     $$S = \min(\text{creditAmount}(C), \text{debtAmount}(D))$$
   - Record a transaction: **$D$ pays $C$ the amount $S$**.
   - Subtract $S$ from both balances:
     $$\text{Remaining Credit} = \text{creditAmount}(C) - S$$
     $$\text{Remaining Debt} = \text{debtAmount}(D) - S$$
   - If a user still has a remaining balance, push them back onto their respective heap.

### Complexity
- **Time Complexity:** $O(N \log N)$ where $N$ is the number of members. Each iteration pops at least one person permanently, and heap operations run in $O(\log N)$ time.
- **Space Complexity:** $O(N)$ to hold the priority queues.

---

## 30. Multiple Split Methods Documentation

Splitly supports three mathematical split strategies, managed via `SplitStrategy.java`:

### 1. Equal Split Strategy
Divides the total amount equally among the $N$ participants.
- **Formula:**
  $$\text{Per Head Base} = \lfloor \frac{\text{Total Amount}}{N} \rfloor \quad (\text{rounded down to 2 decimal places})$$
- **Remainder Compensation:** To handle rounding issues (e.g., split \$100.00 among 3 users), the system allocates the remainder to the last participant:
  $$\text{Share}_i = \text{Per Head Base} \quad \text{for} \quad i < N$$
  $$\text{Share}_N = \text{Total Amount} - \sum_{i=1}^{N-1} \text{Share}_i = \$100.00 - \$66.66 = \$33.34$$

### 2. Exact Split Strategy
Participants are assigned explicit currency allocations.
- **Validation Rule:**
  $$\sum \text{shareAmount}_i = \text{Total Amount} \pm 0.01$$

### 3. Percentage Split Strategy
Participants are assigned percentage values.
- **Validation Rule:**
  $$\sum \text{sharePercentage}_i = 100.00\% \pm 0.01\%$$
- **Formula:**
  $$\text{Share}_i = \lfloor \frac{\text{Total Amount} \times \text{sharePercentage}_i}{100} \rfloor$$
  - Similar to Equal Split, the final participant's share absorbs any remaining pennies to ensure the sum matches the total amount exactly.

---

## 31. Gamification Documentation

The gamification system encourages prompt settlements and group participation.

```mermaid
graph LR
    A[Event: Settlement Completed] -->|Evaluate| B(Streak Tracking Service)
    A -->|Evaluate| C(Trust Score Service)
    D[Event: Expense Created] -->|Evaluate| C
    B -->|Check Milestones| E[Badge Engine Service]
    C -->|Check Milestones| E
    E -->|Unlock| F[UserBadge Saved]
```

### Trust Score Formula
A user's Trust Score ($T$) ranges from 0.00 to 100.00. The default score is 50.00, and it is calculated as follows:
$$T = \text{Base} + (\text{Timeliness} \times 0.40) + \text{Streak Bonus} + \text{Contribution Bonus}$$

- **Base Score:** Fixed at $40.0$.
- **Timeliness Rate (Max 40 points):** Based on the ratio of on-time settlements (paid within 72 hours of request):
  $$\text{Timeliness} = \frac{\text{On-Time Settlements}}{\text{Total Settlements}} \times 100 \quad (\text{defaults to } 50.0 \text{ if total settlements } = 0)$$
- **Streak Bonus (Max 20 points):** Increments by 2.0 points for each consecutive day a user completes a settlement:
  $$\text{Streak Bonus} = \min(\text{streakCount} \times 2.0, 20.0)$$
- **Contribution Bonus (Max 15 points):** Awarded for logging expenses to encourage active group participation:
  $$\text{Contribution Bonus} = \min(\frac{\text{contributionScore}}{5.0}, 15.0)$$

### Badges System Rules

| Badge Name | Badge Type Enum | Eligibility Criteria | Description |
| :--- | :--- | :--- | :--- |
| **Trusted Payer** | `TRUSTED_PAYER` | Trust Score $\ge 90.00$ | Awarded to users with consistently high trust scores. |
| **Fast Settler** | `FAST_SETTLER` | On-time Settlements $\ge 5$ | Awarded for paying debts within 72 hours of creation. |
| **Expense Master** | `EXPENSE_MASTER` | Total logged expenses $\ge 15$ | Awarded for active expense logging. |
| **Group Leader** | `GROUP_LEADER` | Admin role in $\ge 3$ groups | Awarded for organizing expense groups. |

---

## 32. Analytics Documentation

The Analytics system processes transaction logs to generate visual summaries:

### 1. Monthly Spending Trends
Groups transactions by month to display spending over time.
- **SQL Query Logic:**
  ```sql
  SELECT TO_CHAR(created_at, 'YYYY-MM') AS month, SUM(amount) AS total 
  FROM expenses 
  WHERE group_id = :groupId 
  GROUP BY TO_CHAR(created_at, 'YYYY-MM') 
  ORDER BY month ASC;
  ```

### 2. Category Analysis
Analyzes group expenses by category to visualize where money is spent.
- **SQL Query Logic:**
  ```sql
  SELECT category, SUM(amount) AS total 
  FROM expenses 
  WHERE group_id = :groupId 
  GROUP BY category;
  ```

---

## 33. Security Documentation

Splitly implements a multi-layered security model to protect user data and ensure secure transactions:

1. **Transport Layer Security:** Password inputs are masked, and REST controllers require secure headers.
2. **Spring Security Configuration:** Disables CSRF (since JWTs are stored client-side in session storage, eliminating cookie-based CSRF vectors) and configures stateless session management.
3. **CORS Configuration:** Restricts cross-origin requests. In development, it allows `http://localhost:5173`. In production, it accepts requests only from the deployed frontend domain.

---

## 34. JWT Authentication Documentation

The stateless JWT process works as follows:

```
[User Login UI] 
      |   (email / password)
      v
[POST /api/auth/login]
      |
      +---> [Verify BCrypt Hash]
      |
      +---> [Generate JWT Token]
                  |  - Subject: rahul@gmail.com
                  |  - Issued: 2026-06-05
                  |  - Expires: +24 hours
                  |  - Signed with: HMAC256(JWT_SECRET)
                  v
[React UI Store]
      |   (Save Token in Session/LocalStorage)
      |
      +---> [Subsequent API Call]
                  |  - Set Header: Authorization: Bearer <TOKEN>
                  v
            [Spring Security JwtFilter]
                  |  - Parse Claims
                  |  - Set UsernamePasswordAuthenticationToken in Context
                  v
            [Resource Controller Executed]
```

---

## 35. PostgreSQL Migration Documentation

Splitly transitioned from a volatile, in-memory H2 database in development to a persistent PostgreSQL database for development and production environments.

### Profile Structure
- **dev (`application-dev.properties`):** Connects to a local PostgreSQL instance (`splitly_db`). Uses Hibernate's `update` DDL auto strategy to apply schema changes automatically during development.
- **test (`application-test.properties`):** Connects to an in-memory H2 database instance. Uses `create-drop` DDL auto strategy to ensure a clean slate for running tests.
- **prod (`application-prod.properties`):** Configured via environment variables for database credentials and uses `update` DDL auto strategy for schema updates.

---

## 36. Testing Strategy

The testing strategy validates the core algorithms, API contracts, and user flows:

1. **Unit Testing (JUnit 5 & Mockito):**
   * Verifies the core mathematical logic of `DebtOptimizationAlgorithm`.
   * Tests each split strategy (`EqualSplitStrategy`, `ExactSplitStrategy`, `PercentageSplitStrategy`) against rounding edge cases.
2. **Integration Testing (`@SpringBootTest`):**
   * Uses the `test` profile with H2 to run database tests and verify transactional behavior.
3. **Manual Validation Check:**
   * Validates the settlement workflow, login flows, and calculations manually before deployment.

---

## 37. Test Cases

Below is a detailed list of test scenarios for Splitly:

| Test Case ID | Component | Scenario | Input | Expected Output | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-001** | Auth | User Registration | Valid email, secure password | HTTP 201 Created with User object | PASS |
| **TC-002** | Auth | Duplicate Registration | Email that already exists | HTTP 400 Bad Request, message: "Email registered" | PASS |
| **TC-003** | Split | Equal Split | \$100.00 split among 3 users | Users 1 & 2: \$33.33, User 3: \$33.34 | PASS |
| **TC-004** | Split | Percentage Split | \$100.00 split at 33%, 33%, 34% | Users 1 & 2: \$33.00, User 3: \$34.00 | PASS |
| **TC-005** | Split | Split Sum Validation | Exact Split inputs do not sum to total | HTTP 400 Bad Request, "Exact split must equal total" | PASS |
| **TC-006** | Algorithm | Chain Debt | A owes B \$100, B owes C \$100 | Optimized: A pays C \$100 (1 transaction) | PASS |
| **TC-007** | Algorithm | Balanced Group | Net balances are zero | Zero transactions generated | PASS |
| **TC-008** | Gamification | Trust Score Update | Debtor completes payment on time | Trust Score recalculates and increases | PASS |

---

## 38. Sample Goa Trip Example

To illustrate the end-to-end flow of Splitly, let's look at a sample group trip scenario:

### Setup
- **Group Name:** Goa Trip 2026
- **Members:** Rahul (User 1), Pritam (User 2), Sameer (User 3), Vikram (User 4)

### Transactions & Expenses

```
1. Rent Villa: Rahul pays ₹12,000 (Split EQUALLY among all 4 members)
   - Rahul paid: ₹12,000. Each member's share: ₹3,000.
   - Balances: Rahul (+9,000), Pritam (-3,000), Sameer (-3,000), Vikram (-3,000)

2. Dinner: Pritam pays ₹4,000 (Split EXACT: Pritam ₹1,000, Sameer ₹1,500, Vikram ₹1,500, Rahul ₹0)
   - Pritam paid: ₹4,000. Share: Rahul (₹0), Pritam (₹1,000), Sameer (₹1,500), Vikram (₹1,500).
   - Net change: Pritam gets +₹3,000. Rahul gets ₹0. Sameer owes +₹1,500, Vikram owes +₹1,500.
   - Cumulative Balances:
     - Rahul: +9,000 - 0 = +9,000
     - Pritam: -3,000 + 3,000 = 0
     - Sameer: -3,000 - 1,500 = -4,500
     - Vikram: -3,000 - 1,500 = -4,500

3. Fuel: Sameer pays ₹3,000 (Split PERCENTAGE: Rahul 50%, Pritam 50%, Sameer 0%, Vikram 0%)
   - Sameer paid: ₹3,000. Share: Rahul 50% (₹1,500), Pritam 50% (₹1,500). Sameer & Vikram: ₹0.
   - Net change: Sameer gets +₹3,000. Rahul owes +₹1,500, Pritam owes +₹1,500.
   - Cumulative Balances:
     - Rahul: +9,000 - 1,500 = +7,500
     - Pritam: 0 - 1,500 = -1,500
     - Sameer: -4,500 + 3,000 = -1,500
     - Vikram: -4,500 + 0 = -4,500
```

### Net Balances Before Optimization
- **Rahul:** $+₹7,500$ (Creditor)
- **Pritam:** $-₹1,500$ (Debtor)
- **Sameer:** $-₹1,500$ (Debtor)
- **Vikram:** $-₹4,500$ (Debtor)

### Naive Transactions vs. Optimized Transactions

```
Naive flow: 
  - Pritam pays Rahul ₹1,500
  - Sameer pays Rahul ₹1,500
  - Vikram pays Rahul ₹3,000 & pays Sameer ₹1,500 (4 transactions)

Optimized Debt Optimization Algorithm:
  - Debtors Priority Queue (Max-Heap): [Vikram: 4500, Sameer: 1500, Pritam: 1500]
  - Creditors Priority Queue (Max-Heap): [Rahul: 7500]

Iteration 1:
  - Pop Largest Debtor: Vikram (4500) & Largest Creditor: Rahul (7500)
  - Settlement amount: Min(4500, 7500) = 4500
  - Transaction 1: Vikram pays Rahul ₹4,500
  - Remaining Credit: Rahul (3000). Vikram's debt is cleared.
  - Creditors Queue: [Rahul: 3000]

Iteration 2:
  - Pop Largest Debtor: Sameer (1500) & Largest Creditor: Rahul (3000)
  - Settlement amount: Min(1500, 3000) = 1500
  - Transaction 2: Sameer pays Rahul ₹1,500
  - Remaining Credit: Rahul (1500). Sameer's debt is cleared.
  - Creditors Queue: [Rahul: 1500]

Iteration 3:
  - Pop Largest Debtor: Pritam (1500) & Largest Creditor: Rahul (1500)
  - Settlement amount: Min(1500, 1500) = 1500
  - Transaction 3: Pritam pays Rahul ₹1,500
  - Remaining Credit: Rahul (0). Pritam's debt is cleared.

Optimization Result:
  - Vikram pays Rahul ₹4,500
  - Sameer pays Rahul ₹1,500
  - Pritam pays Rahul ₹1,500
  - Total Transactions: 3 (reduced from naive 5+ steps).
```

### Settlement & Gamification Rewards
- Vikram initiates a payment of **₹4,500** to Rahul. The settlement status is set to `PROCESSING`.
- Rahul receives a notification and clicks "Confirm". The settlement status updates to `COMPLETED`.
- **XP & Badges Update:**
  * Vikram’s settlement completed within 2 hours, qualifying as an on-time payment.
  * Vikram's Trust Score recalculates: his on-time settlement count increments, which increases his Timeliness Rate and improves his Trust Score.
  * Rahul earns Contribution points for logging the rent villa expense.

---

## 39. Deployment Guide

### Frontend Deployment (Vercel)
1. **Build Project:** Compile the React frontend:
   ```bash
   cd frontend
   npm run build
   ```
2. **Deploy via Vercel CLI:**
   ```bash
   npx vercel --prod
   ```
3. **Configure Environment Variables:** Add `VITE_API_URL` pointing to your deployed backend URL.

### Backend Deployment (Railway)
1. Log in to Railway and create a new project.
2. Provision a **PostgreSQL** database instance.
3. Deploy the Spring Boot application and connect it to the database using the following environment variables:
   - `SPRING_PROFILE=prod`
   - `DATABASE_URL=${{Postgres.DATABASE_URL}}`
   - `DB_USERNAME=${{Postgres.PGUSER}}`
   - `DB_PASSWORD=${{Postgres.PGPASSWORD}}`
   - `JWT_SECRET=your_32_character_security_key`
   - `CORS_ORIGINS=https://your-app.vercel.app`

---

## 40. Configuration Guide

To run Splitly locally, configure your environment parameters using the details below:

### Backend Development Environment (`.env`)
Create a `.env` file in `backend/` directory:
```env
SPRING_PROFILE=dev
DATABASE_URL=jdbc:postgresql://localhost:5432/splitly_db
DB_USERNAME=postgres
DB_PASSWORD=postgres
JWT_SECRET=your_development_jwt_secret_key_at_least_32_chars
CORS_ORIGINS=http://localhost:5173
```

### Run Commands (Windows PowerShell)
```powershell
# Run backend
$env:SPRING_PROFILE="dev"
./mvnw spring-boot:run

# Run tests
$env:SPRING_PROFILE="test"
./mvnw test
```

---

## 41. User Manual

### 1. Registration and Login
- Open the application in your browser.
- Navigate to the **Sign Up** tab to create an account, then log in to view the dashboard.

### 2. Group Dashboard
- Click **Create Group** to start a new expense sharing group.
- Select the group type (Hostel, Trip, Roommates, etc.) and search for members by email to invite them.

### 3. Logging Expenses
- Within a group, click **Add Expense**.
- Input the description, amount, split method (Equal, Exact, or Percentage), and select the participants.
- Click **Save**. The system will validate inputs and update everyone's balances.

### 4. Settlements
- Go to the **Settlements** tab to view optimized debts.
- If you owe money, click **Pay** to record a transaction.
- If you are owed money, click **Confirm** once you receive the funds to complete the settlement.

---

## 42. Limitations

1. **Synchronous REST Updates:** Updates are currently fetch-based. Real-time updates require page refreshes or HTTP polling rather than WebSockets.
2. **Manual Settlement Validation:** Settling debts requires a manual payment transfer (e.g., UPI, Venmo) followed by manual confirmation on the platform. Direct bank or API gateway payment integrations are not supported.
3. **No Receipt OCR:** Expense details must be entered manually; receipt photo uploads and OCR parsing are not implemented.

---

## 43. Future Enhancements

1. **WebSocket Integration:** Add WebSockets for real-time messaging, expense updates, and settlement notifications.
2. **Payment Gateway & UPI Integration:** Implement UPI deep-linking (generating UPI QR codes containing exact transaction amounts) to streamline payments.
3. **OCR Receipt Parsing:** Integrate a receipt scanner utilizing Google Cloud Vision OCR to extract amounts and line items automatically.
4. **Recurring Expenses:** Add support for automated recurring bills (e.g., monthly rent or internet).

---

## 44. Conclusion

Splitly is a collaborative expense splitting and settlement platform designed to solve the complexities of shared group finances. By combining automated split calculations, a greedy debt optimization engine, and gamification mechanics (like streaks and Trust Scores), the platform ensures transparent, optimized, and timely settlements. The clean separation of concerns between the React frontend and Spring Boot backend, combined with persistent PostgreSQL storage, provides a reliable and scalable project architecture.

---

## 45. References

1. **Spring Boot Documentation:** [https://spring.io/projects/spring-boot](https://spring.io/projects/spring-boot)
2. **React 18 & Vite Guide:** [https://vitejs.dev/guide/](https://vitejs.dev/guide/)
3. **PostgreSQL Relational Design:** [https://www.postgresql.org/docs/](https://www.postgresql.org/docs/)
4. **Greedy Optimization & Queue Algorithms:** Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2009). *Introduction to Algorithms* (3rd ed.). MIT Press.
5. **JSON Web Token Security Standards:** RFC 7519.
