# AGENTS.md

## Project
This is a Vite + React + TypeScript application.

## UI Stack
Use:
- React
- TypeScript
- Ant Design
- Tailwind CSS

## Color Scheme
| Color Use                          |            Approx. RGB | Hex         |
| ---------------------------------- | ---------------------: | ----------- |
| Dark navy / charcoal text and gear |    **RGB(14, 39, 56)** | **#0E2738** |
| Deep blue shadow/gradient          |    **RGB(0, 79, 121)** | **#004F79** |
| Teal blue accent                   |   **RGB(0, 143, 162)** | **#008FA2** |
| Bright teal highlight              |  **RGB(17, 166, 178)** | **#11A6B2** |
| Light gray background/shadow       | **RGB(244, 247, 248)** | **#F4F7F8** |
| White background/interior          | **RGB(255, 255, 255)** | **#FFFFFF** |

Recommended simplified palette for your branding:

Role	    RGB	Hex
Primary	    RGB(14, 39, 56)	#0E2738
Secondary	RGB(0, 143, 162)	#008FA2
Accent	    RGB(17, 166, 178)	#11A6B2
Background	RGB(255, 255, 255)	#FFFFFF

## Styling Rules
- Use Ant Design for main UI components such as Layout, Menu, Button, Form, Input, Table, Modal, Drawer, Card, Tabs, DatePicker, Select, and notifications.
- Use Tailwind CSS for spacing, layout utilities, responsiveness, alignment, sizing, and small visual adjustments.
- Do not replace Ant Design components with raw HTML when an Ant Design component exists.
- Do not overuse custom CSS.
- Prefer Tailwind utility classes over separate CSS files for simple styling.
- Keep Ant Design theme customization inside `ConfigProvider`.

## Font
default: font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
font-family: Inter, "Segoe UI", system-ui, sans-serif;
For enterprise apps, avoid making text too big. Suggested sizes:

UI Element	    Size
Sidebar menu	14px
Table content	13px to 14px
Form labels	    13px to 14px
Page title	    20px to 24px
Section title	16px to 18px
Dashboard metric value	24px to 32px

## Component Rules
- Use React function components.
- Use TypeScript strictly.
- Prefer small reusable components.
- Use named exports for shared components.
- Keep page components under `src/pages`.
- Keep reusable components under `src/components`.
- Keep layouts under `src/layouts`.
- Keep API calls under `src/services`.

## Commands
- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`

## Verification
Before finishing a task, run:
- `npm run build`
- `npm run lint`

## Expected Output From Codex
When completing a task, summarize:
- files created
- files modified
- commands run
- any issue encountered