## Plan for Notification Center

### 1. File Structure
- Create `src/components/NotificationCenter/NotificationCenter.tsx`
- Create `src/components/NotificationCenter/NotificationCenter.module.css`
- Create `src/components/NotificationCenter/NotificationItem.tsx`
- Create `src/components/NotificationCenter/NotificationItem.module.css`
- Create `src/types/notification.d.ts` for notification types.

### 2. Core Logic & UI
- **NotificationCenter.tsx**: 
    - Fetch notifications (mock API for now).
    - Display a list of `NotificationItem` components.
    - Implement "Mark all as read" functionality.
    - Handle loading, empty, and error states.
    - Implement accessibility features (e.g., `aria-label`).
- **NotificationItem.tsx**: 
    - Display individual notification details.
    - Implement "Mark as read" for individual notifications.
    - Implement "Dismiss" functionality.
    - Handle hover, focus-visible, and disabled states.

### 3. Edge Cases
- **Loading State**: Show a spinner or skeleton loader while fetching notifications.
- **Empty State**: Display a clear message when there are no notifications.
- **Error State**: Show an error banner with a retry option if fetching fails.
- **No notifications**: Ensure the "Mark all as read" button is disabled.

### 4. Verification Steps
- Run `pnpm run type-check` to ensure type correctness.
- Run `pnpm run lint` to enforce code style and catch potential errors.
- Run `pnpm run test` for unit and integration tests.
- Run `pnpm run test:ui` for UI regression tests.
- Manually verify UI states (loading, empty, error, hover, focus-visible, disabled).
- Manually verify accessibility (semantic HTML, `aria-label`).