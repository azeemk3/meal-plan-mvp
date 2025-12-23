# PRODUCT REQUIREMENTS DOCUMENT

## EXECUTIVE SUMMARY

**Product Name:** WeeklyMeal

**Product Vision:** WeeklyMeal empowers health-conscious individuals to take control of their nutrition through structured, easy-to-follow 7-day meal plans. The app provides a simple calendar interface where users can browse pre-designed diet templates, view detailed recipes with nutritional information, track their daily consumption, and generate shopping lists—all designed to make healthy eating effortless and sustainable.

**Core Purpose:** Eliminates the daily stress of "what should I eat?" by providing structured meal plans with complete nutritional transparency. Users can follow proven diet templates, understand exactly what they're consuming before each meal, and track their progress throughout the week—solving the common problem of inconsistent eating habits and nutritional uncertainty.

**Target Users:** Health-conscious individuals (ages 25-45) who want structured meal planning without the complexity of custom diet creation. These users understand basic nutrition concepts, want to improve their eating habits, and prefer following expert-designed plans over creating their own from scratch.

**Key MVP Features:**
- 7-Day Cyclic Meal Calendar - User-Generated Content (view, reset, track)
- Meal Detail Cards with Recipes - System Data (view only)
- Nutritional Information Display - System Data (view, calculate totals)
- Diet Plan Templates - Configuration (browse, select, switch)
- User Authentication & Profiles - System/Configuration (full CRUD)
- Shopping List with Persistence - User-Generated Content (create, check/uncheck, persist)
- Meal Completion Tracking - User-Generated Content (mark complete, view history)
- Weekly Summary Reports - System Data (view, export)

**Platform:** Web application (responsive design, accessible via browser on desktop, tablet, and mobile devices)

**Complexity Assessment:** Moderate
- State Management: Backend database (MongoDB) with user-specific data
- External Integrations: None (reduces complexity)
- Business Logic: Moderate - cyclic week resets, nutritional aggregation, plan switching with preservation, weekly summaries

**MVP Success Criteria:**
- Users can select a diet plan and view their 7-day meal calendar
- Users can view complete meal details including recipes and nutritional information before consuming
- Users can mark meals as completed and see daily nutritional totals
- Users can generate shopping lists and check off items while shopping (persisted)
- Users can switch plans mid-week with progress preserved and receive weekly summaries
- All features work responsively across devices

---

## 1. USERS & PERSONAS

**Primary Persona:**
- **Name:** "Sarah the Health Seeker"
- **Context:** 32-year-old marketing professional working full-time, lives alone, wants to eat healthier but struggles with meal planning consistency. Has basic nutrition knowledge (understands calories, protein, carbs) but finds creating custom meal plans overwhelming. Shops for groceries once per week on Sundays.
- **Goals:** Follow a structured eating plan without daily decision fatigue, understand nutritional content before eating, stay accountable to healthy habits, simplify grocery shopping
- **Pain Points:** Wastes time deciding what to eat each day, often makes unhealthy last-minute choices, forgets ingredients when shopping, loses track of nutritional intake, struggles to maintain consistency beyond a few days

**Secondary Persona:**
- **Name:** "Mike the Fitness Enthusiast"
- **Context:** 28-year-old who works out 4-5 times per week, wants to optimize nutrition for muscle gain but doesn't want to hire a nutritionist or spend hours planning meals. Needs higher protein intake and calorie targets aligned with fitness goals.
- **Goals:** Hit daily macro targets consistently, meal prep efficiently on weekends, track adherence to eating plan
- **Pain Points:** Generic diet plans don't align with fitness goals, tracking macros manually is tedious, needs variety to avoid meal fatigue

---

## 2. FUNCTIONAL REQUIREMENTS

### 2.1 Core MVP Features (Priority 0)

**FR-001: 7-Day Cyclic Meal Calendar**
- **Description:** Display a standard 7-day week (Day 1 through Day 7) showing breakfast, lunch, and dinner for each day from the user's selected diet plan
- **Entity Type:** User-Generated Content (user's active week instance)
- **Operations:** View calendar, Mark meals complete, Reset week (starts new cycle), View daily nutritional totals
- **Key Rules:** Week cycles independently of calendar dates; user manually resets at start of each week; daily totals calculate automatically from meal data
- **Acceptance:** Users view their 7-day plan, see all meals organized by day and meal type, mark meals as eaten, and reset the week to start fresh

**FR-002: Meal Detail Cards with Recipes**
- **Description:** Display complete meal information including recipe name, ingredients with quantities, step-by-step cooking instructions, prep time, cook time, and serving size
- **Entity Type:** System Data (read-only meal database)
- **Operations:** View meal details, View ingredients list, View cooking instructions, View timing information
- **Key Rules:** Meal data is pre-populated and read-only; users cannot edit recipes; all meals link to nutritional information
- **Acceptance:** Users click any meal on calendar to see full recipe details, ingredients, and cooking instructions in a modal or detail page

**FR-003: Nutritional Information Display**
- **Description:** Show per-meal and daily aggregated nutritional values including calories, protein, carbs, and fats; display detailed breakdown in morning view and total calories only in weekly summary
- **Entity Type:** System Data (calculated from meal database)
- **Operations:** View per-meal nutrition, View daily totals (before consuming), View weekly summary (total calories only)
- **Key Rules:** Daily totals show full breakdown (calories, protein, carbs, fats) when viewing day's meals; weekly summary shows only total calories consumed; values are pre-calculated and stored per meal
- **Acceptance:** Users see nutritional breakdown for each meal, view daily totals before eating, and receive weekly summary with total calories at week end

**FR-004: Diet Plan Templates**
- **Description:** Provide 3-4 pre-designed diet plan templates (e.g., Balanced Diet, Weight Loss, Muscle Gain, Low Carb) that users can browse and select as their active plan
- **Entity Type:** Configuration (system-provided templates)
- **Operations:** Browse available plans, View plan details and sample meals, Select plan as active, Switch between plans
- **Key Rules:** Each plan contains 7 days of meals (21 meals total); switching plans preserves previous week's progress; users can only have one active plan at a time
- **Acceptance:** Users browse diet templates, view plan descriptions and nutritional profiles, select a plan to activate, and switch plans while preserving progress

**FR-005: User Authentication & Profiles**
- **Description:** Secure user registration, login, session management, and profile viewing with account settings
- **Entity Type:** System/Configuration
- **Operations:** Register new account, Login with credentials, View profile, Edit profile (name, email, password), Logout, Delete account
- **Key Rules:** Passwords securely hashed; sessions persist across browser sessions; email must be unique; profile stores active plan and progress data
- **Acceptance:** Users register with email/password, login securely, view and edit their profile, and manage their account settings

**FR-006: Shopping List Generation with Persistence**
- **Description:** Aggregate all ingredients from the user's active 7-day plan into a consolidated shopping list with quantities; allow users to check off items while shopping with status persisted across sessions
- **Entity Type:** User-Generated Content
- **Operations:** Generate list from active plan, View shopping list, Check/uncheck items, Clear completed items, Regenerate list
- **Key Rules:** List aggregates duplicate ingredients with summed quantities; checked status persists in database; list regenerates when user switches plans or resets week
- **Acceptance:** Users generate a shopping list from their meal plan, check off items while shopping (status saved), and access the same list state across sessions and devices

**FR-007: Meal Completion Tracking**
- **Description:** Allow users to mark individual meals as completed (eaten) and track their adherence throughout the week
- **Entity Type:** User-Generated Content
- **Operations:** Mark meal as complete, Unmark meal (if marked by mistake), View completion status on calendar, View completion history
- **Key Rules:** Completion status saved per meal per day; users can mark meals in advance or retroactively; completion data feeds into weekly summary
- **Acceptance:** Users mark meals as eaten via checkbox on calendar, see visual indication of completed meals, and track their adherence throughout the week

**FR-008: Weekly Summary Reports**
- **Description:** Generate end-of-week summary showing total calories consumed, completion rate, and detailed nutritional breakdown for the entire week regardless of plan switches
- **Entity Type:** System Data (generated report)
- **Operations:** View weekly summary, View detailed nutritional breakdown, Export summary, Archive summary
- **Key Rules:** Summary calculates from actual meals marked complete; if user switches plans mid-week, summary includes meals from both plans; detailed breakdown shows calories, protein, carbs, fats for the week; summary generated when user resets week
- **Acceptance:** Users receive weekly summary showing total calories consumed, completion percentage, and full nutritional breakdown when they reset their week or view past weeks

---

## 3. USER WORKFLOWS

### 3.1 Primary Workflow: Complete Weekly Meal Planning Cycle

**Trigger:** New user registers or existing user starts a new week
**Outcome:** User successfully follows a structured meal plan for 7 days, tracks consumption, shops with generated list, and receives weekly summary

**Steps:**
1. User registers/logs in and browses available diet plan templates (Balanced, Weight Loss, Muscle Gain, Low Carb)
2. User selects a diet plan; system loads 7-day meal calendar showing breakfast, lunch, dinner for Day 1-7
3. User views daily meals and nutritional totals (calories, protein, carbs, fats) before starting the day
4. User generates shopping list; system aggregates all ingredients from 7-day plan with quantities
5. User shops and checks off items on shopping list (status persists); system saves checked state to database
6. Throughout the week, user marks meals as completed after eating; system updates completion status and recalculates daily totals
7. At week end, user resets week; system generates weekly summary showing total calories consumed, completion rate, and detailed nutritional breakdown
8. User reviews summary, then starts new cycle (can keep same plan or switch to different template)

### 3.2 Key Supporting Workflows

**View Meal Details:** User clicks meal card on calendar → system displays modal with recipe name, ingredients, cooking instructions, prep/cook time, and nutritional info → user reads details and closes modal

**Mark Meal Complete:** User clicks checkbox on meal card → system marks meal as eaten, updates completion status in database, recalculates daily nutritional totals → user sees visual confirmation (checkmark, color change)

**Switch Diet Plans Mid-Week:** User navigates to plan selection → chooses new plan → system preserves current week's progress (meals marked complete), loads new plan's meals for remaining days → user continues tracking with new plan

**Generate Shopping List:** User clicks "Generate Shopping List" button → system aggregates all ingredients from active 7-day plan, sums duplicate items, displays consolidated list → user views list and begins checking off items

**Reset Week:** User clicks "Reset Week" button → system generates weekly summary (total calories, completion rate, detailed breakdown) → displays summary to user → archives current week's data → resets calendar to Day 1 with all meals unmarked

---

## 4. BUSINESS RULES

### 4.1 Entity Lifecycle Rules

| Entity | Type | Who Creates | Who Edits | Who Deletes | Delete Action |
|--------|------|-------------|-----------|-------------|---------------|
| User Account | System/Config | User (registration) | User (profile) | User (account deletion) | Hard delete + cascade |
| Active Week Instance | User-Generated | System (plan selection) | User (mark meals) | System (reset week) | Archive to history |
| Meal Completion Status | User-Generated | User (mark complete) | User (unmark) | System (week reset) | Archive with week |
| Shopping List | User-Generated | System (generate) | User (check items) | User (clear) | Soft delete |
| Diet Plan Template | Configuration | System (pre-loaded) | None | None | Not allowed |
| Meal Recipe | System Data | System (pre-loaded) | None | None | Not allowed |
| Weekly Summary | System Data | System (week reset) | None | User (delete history) | Soft delete |

### 4.2 Data Validation Rules

| Entity | Required Fields | Key Constraints |
|--------|-----------------|-----------------|
| User Account | email, password, name | Email unique, password min 8 chars, name min 2 chars |
| Active Week Instance | userId, planId, startDate, currentDay | currentDay between 1-7, one active week per user |
| Meal Completion | userId, mealId, dayNumber, completed | dayNumber 1-7, completed boolean, unique per user/meal/day |
| Shopping List Item | userId, ingredient, quantity, checked | quantity > 0, checked boolean default false |
| Diet Plan Template | name, description, meals (21) | Must have exactly 21 meals (7 days × 3 meals) |
| Meal Recipe | name, ingredients, instructions, nutrition | Calories > 0, protein/carbs/fats >= 0, ingredients array not empty |

### 4.3 Access & Process Rules

- Users can only view and modify their own data (meal completions, shopping lists, active week)
- Diet plan templates and meal recipes are read-only system data shared across all users
- Weekly summary generates automatically when user clicks "Reset Week" button
- Shopping list regenerates when user switches diet plans or resets week (previous list archived)
- Meal completion status persists when switching plans mid-week (preserved in weekly summary)
- Daily nutritional totals calculate in real-time based on meals marked complete
- Weekly summary shows total calories only; detailed breakdown available on-demand
- Users can view past weekly summaries (archived history) but cannot edit them
- Maximum 52 weekly summaries stored per user (1 year of history)

---

## 5. DATA REQUIREMENTS

### 5.1 Core Entities

**User**
- **Type:** System/Configuration | **Storage:** MongoDB (backend database)
- **Key Fields:** id, email (unique), passwordHash, name, createdAt, updatedAt, activePlanId (reference), currentWeekId (reference)
- **Relationships:** has one ActiveWeek, has many WeeklySummaries, has one ShoppingList, has many MealCompletions
- **Lifecycle:** Full CRUD - register, login, view profile, edit profile, delete account (cascade deletes all user data)

**DietPlanTemplate**
- **Type:** Configuration | **Storage:** MongoDB (backend database)
- **Key Fields:** id, name, description, targetCalories, targetProtein, targetCarbs, targetFats, meals (array of 21 meal references), createdAt
- **Relationships:** has many Meals (21 total: 7 days × 3 meals), referenced by many Users (activePlanId)
- **Lifecycle:** View only - pre-loaded system data, users browse and select but cannot edit

**Meal**
- **Type:** System Data | **Storage:** MongoDB (backend database)
- **Key Fields:** id, name, mealType (breakfast/lunch/dinner), ingredients (array), instructions (array), prepTime, cookTime, servings, calories, protein, carbs, fats, createdAt
- **Relationships:** belongs to many DietPlanTemplates, referenced by many MealCompletions
- **Lifecycle:** View only - pre-loaded recipes, users view details but cannot modify

**ActiveWeek**
- **Type:** User-Generated Content | **Storage:** MongoDB (backend database)
- **Key Fields:** id, userId, planId (reference), startDate, currentDay (1-7), meals (array of 21 meal references), createdAt, updatedAt
- **Relationships:** belongs to User, references DietPlanTemplate, has many MealCompletions
- **Lifecycle:** Create (plan selection), View (calendar), Update (mark meals, increment day), Delete (reset week → archive to WeeklySummary)

**MealCompletion**
- **Type:** User-Generated Content | **Storage:** MongoDB (backend database)
- **Key Fields:** id, userId, weekId, mealId, dayNumber (1-7), mealType, completed (boolean), completedAt (timestamp), calories, protein, carbs, fats
- **Relationships:** belongs to User, belongs to ActiveWeek, references Meal
- **Lifecycle:** Create (mark complete), Update (unmark), View (calendar status), Archive (week reset)

**ShoppingList**
- **Type:** User-Generated Content | **Storage:** MongoDB (backend database)
- **Key Fields:** id, userId, planId, items (array of {ingredient, quantity, unit, checked}), generatedAt, updatedAt
- **Relationships:** belongs to User, references DietPlanTemplate
- **Lifecycle:** Create (generate from plan), Update (check/uncheck items), Delete (clear list), Regenerate (plan switch or week reset)

**WeeklySummary**
- **Type:** System Data | **Storage:** MongoDB (backend database)
- **Key Fields:** id, userId, weekStartDate, weekEndDate, planIds (array - supports mid-week switches), totalCalories, totalProtein, totalCarbs, totalFats, mealsCompleted, totalMeals, completionRate, createdAt
- **Relationships:** belongs to User, references DietPlanTemplates (can be multiple if switched mid-week)
- **Lifecycle:** Create (week reset), View (history), Export (download), Delete (user removes from history)

### 5.2 Data Storage Strategy

- **Primary Storage:** MongoDB backend database for all user data, meal plans, recipes, and tracking
- **Capacity:** No practical limits with MongoDB; designed to support thousands of users with full meal history
- **Persistence:** All data persists across sessions and devices; users access same state from any browser
- **Caching:** Frontend caches diet plan templates and meal recipes to reduce database queries; user-specific data (completions, shopping list) fetched fresh on each session
- **Audit Fields:** All entities include createdAt and updatedAt timestamps; MealCompletion includes completedAt for precise tracking
- **Data Retention:** Weekly summaries retained for 52 weeks (1 year); older summaries auto-archived or deleted based on user preference

---

## 6. INTEGRATION REQUIREMENTS

No external integrations required for MVP. All functionality is self-contained within the WeeklyMeal application using MongoDB for data storage and standard web technologies for the frontend.

---

## 7. VIEWS & NAVIGATION

### 7.1 Primary Views

**Landing/Login Page** (`/`) - User registration and login forms, brief product description, call-to-action to get started

**Plan Selection Page** (`/plans`) - Grid of diet plan template cards showing name, description, target calories/macros, sample meals; user clicks to select active plan

**7-Day Calendar Dashboard** (`/dashboard`) - Main view showing 7-day grid (Day 1-7) with breakfast, lunch, dinner for each day; displays meal names, thumbnails, completion checkboxes, and daily nutritional totals; "Generate Shopping List" and "Reset Week" buttons at top

**Meal Detail Modal** (`/meals/:id`) - Overlay or full-page view showing meal name, image, ingredients list with quantities, step-by-step cooking instructions, prep/cook time, servings, and complete nutritional breakdown

**Shopping List Page** (`/shopping-list`) - Checklist of all ingredients aggregated from 7-day plan with quantities and units; checkboxes persist checked state; "Clear Completed" and "Regenerate" buttons

**Weekly Summary Page** (`/summary`) - Displays total calories consumed, completion rate percentage, detailed nutritional breakdown (protein, carbs, fats), and comparison to plan targets; "Start New Week" button; access to past summaries

**User Profile/Settings** (`/profile`) - User account information (name, email), active diet plan, option to change password, view weekly summary history, export data, delete account

### 7.2 Navigation Structure

**Main Nav (Logged In):** Dashboard | Shopping List | Plans | Profile | Logout
**Default Landing:** Dashboard (7-day calendar view)
**Mobile:** Bottom navigation bar with icons for Dashboard, Shopping List, Plans, Profile; hamburger menu for secondary actions
**Responsive Behavior:** Calendar switches from 7-column grid (desktop) to single-day cards (mobile); meal detail modal becomes full-page view on mobile

---

## 8. MVP SCOPE & CONSTRAINTS

### 8.1 MVP Success Definition

The MVP is successful when:
- ✅ Users can register, select a diet plan, and view their 7-day meal calendar
- ✅ Users can view complete meal details including recipes and nutritional information
- ✅ Users can mark meals as completed and see daily nutritional totals update in real-time
- ✅ Users can generate a shopping list, check off items while shopping, and have checked status persist across sessions
- ✅ Users can switch diet plans mid-week with previous progress preserved
- ✅ Users can reset their week and receive a weekly summary showing total calories consumed and detailed nutritional breakdown
- ✅ All features work responsively on desktop, tablet, and mobile browsers
- ✅ Data persists across sessions and devices (MongoDB backend)
- ✅ 70% of users complete at least 5 meals in their first week
- ✅ Users view meal details for average of 10+ meals per week
- ✅ 60% of users generate and use the shopping list feature
- ✅ Users return to app at least 3 times per week to track meals

### 8.2 In Scope for MVP

Core features included:
- FR-001: 7-Day Cyclic Meal Calendar with daily nutritional totals
- FR-002: Meal Detail Cards with complete recipes and cooking instructions
- FR-003: Nutritional Information Display (per-meal and daily aggregation)
- FR-004: 3-4 Pre-Designed Diet Plan Templates (Balanced, Weight Loss, Muscle Gain, Low Carb)
- FR-005: User Authentication & Profile Management
- FR-006: Shopping List Generation with persistent checked state
- FR-007: Meal Completion Tracking with visual indicators
- FR-008: Weekly Summary Reports with total calories and detailed breakdown

**Data & Content:**
- 3-4 complete diet plan templates with 21 meals each (7 days × 3 meals)
- 60-80 unique meal recipes with complete ingredients, instructions, and nutritional data
- Pre-calculated nutritional values for all meals (calories, protein, carbs, fats)

**User Experience:**
- Responsive design for desktop, tablet, and mobile
- Persistent shopping list checked state across sessions
- Mid-week plan switching with progress preservation
- Weekly summary generation on week reset
- Past weekly summary history (up to 52 weeks)

### 8.3 Technical Constraints

- **Data Storage:** MongoDB backend database for all user data, meal plans, recipes, and tracking
- **Concurrent Users:** Designed to support 1,000+ concurrent users with standard MongoDB scaling
- **Performance:** Page loads <2 seconds, meal completion updates instant (<500ms), shopping list checks persist immediately
- **Browser Support:** Chrome, Firefox, Safari, Edge (last 2 versions)
- **Mobile:** Responsive design, iOS Safari and Android Chrome support, touch-optimized interactions
- **Offline:** Not supported in MVP - requires internet connection for all operations
- **Authentication:** JWT-based authentication with secure password hashing (bcrypt)
- **API:** RESTful API for frontend-backend communication

### 8.4 Known Limitations

**For MVP:**
- **No Custom Meal Plans:** Users can only select from pre-designed templates, cannot create custom plans or swap individual meals
- **No Meal Substitutions:** Users cannot replace meals they dislike; must follow plan as designed or switch to different template
- **No Nutritional Goal Customization:** Target calories/macros are fixed per plan template, not personalized to user's body metrics
- **No Social Features:** No meal sharing, community, or social accountability features
- **No Recipe Scaling:** Recipes are fixed to default serving sizes, cannot adjust portions
- **No Meal Prep Scheduling:** No calendar integration or meal prep day planning
- **Limited Plan Templates:** Only 3-4 diet plans available; no specialized diets (vegan, keto, paleo, etc.)
- **No Progress Analytics:** Weekly summaries are basic; no trend charts, weight tracking, or long-term analytics
- **No Grocery Delivery Integration:** Shopping list is manual; no integration with Instacart, Amazon Fresh, etc.

**Future Enhancements (Post-MVP):**
- AI-powered personalized meal plans based on user preferences, dietary restrictions, and goals
- Meal substitution engine allowing users to swap meals within same nutritional range
- Custom meal plan builder with drag-and-drop interface
- Integration with fitness trackers (Fitbit, Apple Health) for calorie burn tracking
- Grocery delivery API integration for one-click shopping
- Social features: share meal plans, follow friends, community challenges
- Advanced analytics: weight tracking, progress photos, trend charts, goal achievement
- Recipe scaling based on household size
- Meal prep day planner with batch cooking optimization
- Expanded diet template library (20+ plans including specialized diets)

---

## 9. ASSUMPTIONS & DECISIONS

### 9.1 Platform Decisions

- **Type:** Full-stack web application (React frontend + Node.js/Express backend + MongoDB database)
- **Storage:** MongoDB backend database for all data persistence; no localStorage usage
- **Auth:** JWT-based authentication with secure password hashing; sessions persist via token storage
- **Deployment:** Cloud-hosted (AWS, Heroku, or similar) for scalability and multi-device access

### 9.2 Entity Lifecycle Decisions

**ActiveWeek (User's Current Week):** Create on plan selection, Update as user marks meals, Archive on week reset
- **Reason:** User-generated tracking data needs full lifecycle; archiving preserves history for weekly summaries

**MealCompletion (Tracking Records):** Create when marked complete, Update if unmarked, Archive with week reset
- **Reason:** User-generated tracking data; archiving enables weekly summary generation and historical reporting

**ShoppingList:** Create/Regenerate on demand, Update checked state, Delete on clear
- **Reason:** User-generated checklist needs persistent checked state for shopping experience; regenerates when plan changes

**DietPlanTemplate:** View only (pre-loaded system data)
- **Reason:** Curated content ensures quality and nutritional accuracy; users select but don't modify

**Meal (Recipe):** View only (pre-loaded system data)
- **Reason:** Professional recipes with verified nutritional data; maintaining integrity is critical for health app

**WeeklySummary:** Create on week reset, View in history, Export, Delete from history
- **Reason:** System-generated reports for user review; users can view and export but not edit calculated data

**User Account:** Full CRUD with cascade delete
- **Reason:** Standard user management; account deletion must remove all associated data for privacy compliance

### 9.3 Key Assumptions

1. **Users prefer following expert-designed plans over creating custom plans**
   - Reasoning: Target users are health-conscious but not nutrition experts; they want proven plans without the complexity of custom creation. MVP validates this hypothesis before investing in custom plan builder.

2. **Cyclic 7-day week (Day 1-7) is more valuable than calendar-based weeks**
   - Reasoning: User's clarification indicated manual week resets aligned with their personal schedule, not fixed calendar weeks. This provides flexibility for users who start their "week" on different days (e.g., Sunday meal prep vs. Monday start).

3. **Persistent shopping list checked state is essential for in-store usage**
   - Reasoning: User explicitly requested this feature for shopping experience. Without persistence, users would need to keep app open continuously while shopping, creating poor UX.

4. **Mid-week plan switching with progress preservation is critical**
   - Reasoning: User's clarification emphasized preserving progress when switching plans and generating weekly summaries regardless of switches. This supports users who experiment with different plans or adjust based on changing goals.

5. **Daily nutritional totals shown before consuming, weekly summary shows total calories only**
   - Reasoning: User specified this workflow: view detailed breakdown in morning before eating (planning), but only total calories in weekly summary (since they already reviewed details daily). Reduces information overload in summary view.

6. **3-4 diet plan templates sufficient for MVP validation**
   - Reasoning: Covers primary use cases (balanced diet, weight loss, muscle gain, low carb) without overwhelming users. Validates core hypothesis before expanding template library.

7. **Pre-calculated nutritional values are acceptable (no real-time calculation)**
   - Reasoning: Ensures data accuracy and performance; nutritional values are complex to calculate correctly. Pre-calculated values from verified sources provide reliability for health-focused app.

8. **Users will manually reset week rather than automatic reset**
   - Reasoning: User's clarification indicated manual reset at start of each week. Gives users control over their schedule and ensures they review weekly summary before starting fresh.

### 9.4 Clarification Q&A Summary

**Q:** Should the shopping list items' checked status be saved permanently (persisted across sessions) so users can use the app while shopping, or is a simple read-only list sufficient for the MVP?
**A:** Yes, users can use the app while shopping; checked status must persist across sessions.
**Decision:** Shopping list entity includes persistent "checked" boolean field stored in MongoDB; users can close app and return with same checked state intact.

**Q:** Does the 7-day view represent a specific calendar week (e.g., "Week of Nov 6th") with historical tracking, or is it a cyclical "Standard Week" (Day 1 to Day 7) that the user resets manually?
**A:** It's a cyclic standard week (Day 1-7) that user resets at start of every week and creates meals according to their own needs and requirements.
**Decision:** ActiveWeek entity uses dayNumber (1-7) instead of calendar dates; user manually clicks "Reset Week" button to archive current week and start fresh cycle. This provides flexibility for users to align their "week" with personal schedules.

**Q:** If a user switches from one diet plan to another mid-week, should their progress (meals marked as eaten) be preserved, reset, or archived?
**A:** That plan should be preserved and given a week summary of total calories consumed with the detail breakdown of nutritional values for the complete diet plan whether it's changed over the week or not.
**Decision:** MealCompletion records persist when switching plans; WeeklySummary entity includes planIds array (supports multiple plans per week); weekly summary calculates totals from all meals marked complete regardless of plan switches. This enables accurate tracking even when users experiment with different plans mid-week.

**Q:** In addition to per-meal nutritional info, is it essential for the MVP to calculate and display daily totals (calories/macros) on the calendar view?
**A:** It should work in a way that user first reads the complete nutritional value before consuming in a day and at the end of the week breakdown the nutritional details, but at end of the week just tell the total number of calories only as user already knows the breakdown values as skimmed in the morning before started consuming.
**Decision:** Calendar view displays daily totals with full breakdown (calories, protein, carbs, fats) for planning purposes; WeeklySummary displays total calories prominently with detailed breakdown available on-demand (expandable section or separate view). This balances daily planning needs with weekly summary simplicity.

---

**PRD Complete - Ready for Development**