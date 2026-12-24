
# FE-05: Accessible Component Fundamentals

## Manual Components vs shadcn/ui

### 1. Modal Dialog

- Manual version: Focus handling, keyboard events, Escape key support and focus restoration are implemented manually.
- shadcn/ui: Provides a reusable Dialog API with built-in accessibility behavior through its underlying component primitives.

### 2. Tabs

- Manual version: Arrow keys, Home, End, selected state and ARIA attributes are managed manually.
- shadcn/ui: Provides reusable Tabs, TabsList, TabsTrigger and TabsContent components with keyboard interaction handled internally.

## Learning

- Accessible components require correct ARIA attributes and keyboard support.
- Reusable UI primitives reduce the amount of accessibility logic developers need to maintain.
