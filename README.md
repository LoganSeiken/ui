# @loganseiken/ui

Shared, framework-agnostic design tokens and small React UI primitives.

## Install

```sh
npm install @loganseiken/ui
```

With Tailwind CSS 4, import the app stylesheet first and the package theme second:

```css
@import "tailwindcss";
@import "@loganseiken/ui/theme.css";
```

`theme.css` also owns the document base layer (page height, background, text color, font and smoothing), so an application stylesheet needs only these two imports.

For apps without Tailwind or using another technology, import only the plain CSS tokens:

```css
@import "@loganseiken/ui/tokens.css";
```

Use semantic custom properties such as `var(--ui-background)` and `var(--ui-primary)`.

## Button

```tsx
import { Button } from "@loganseiken/ui";

<Button variant="primary" size="md">Save changes</Button>
<Button loading>Saving</Button>
```

`Button` supports `primary`, `secondary`, `outline`, `ghost`, and `destructive` variants; `sm`, `md`, and `lg` sizes; native button props; and a `loading` state.

## Shared patterns

The package also provides the small compositions used by the suite applications:

```tsx
import { ActionFeedback, ActionForm, AsyncCombobox, ConfirmActionForm, FileInput, LinkButton, MessageBubble, MessageThread, SidebarNav, Slider } from "@loganseiken/ui";

<ActionFeedback status="success" message="Saved" />
<ActionForm initialState={{ status: "idle" }} action={save} submitLabel="Save">
  {({ state, pending }) => <ProfileFields state={state} pending={pending} />}
</ActionForm>
<LinkButton href="/settings" variant="outline">Settings</LinkButton>
<FileInput id="knowledge" name="file" chooseLabel="Choose file" noFileLabel="No file selected" />
<Slider name="priority" steps={[{ value: 0, label: "Low" }, { value: 100, label: "High" }]} aria-label="Priority" />
<MessageThread><MessageBubble direction="inbound" author="Customer" body="Hello" /></MessageThread>
```

`ConfirmActionForm` renders the action form outside the confirmation dialog, so server actions remain reliable when a row revalidates. Pass `hiddenFields`, localized `labels`, and choose `feedback="inline"` or `feedback="toast"` according to whether the surrounding row stays mounted. `EmptyState` also accepts an `actions` slot for more than one action.

`ActionForm` owns the framework-neutral action state shell: it exposes `state` and
`pending` through its render prop, focuses the first invalid control, renders
`ActionFeedback` and a pending-aware `SubmitButton`, preserves submitted values
on client validation errors, and accepts an optional `validate(FormData)`
function. Applications provide labels, fields, identity fields and the action;
the package does not import Next.js or provide translations.

`AsyncCombobox` accepts a framework-neutral `fetcher(query, signal)` and handles
debouncing, cancellation, loading, errors, selected-option preservation and
optional creation. `SidebarNav` receives the current pathname and a router
`linkComponent`; it renders an accessible expanded desktop navigation and an
icon-only mobile navigation. `AccountMenuActionItem` submits a form by its
`formId` using `requestSubmit()`. Keep that form outside the Radix menu because
menu content may unmount after selection.

## Router adapters in apps

The package never imports a router. Components that navigate (`LinkButton`,
`SidebarItem`, `SidebarNav`, `ListItem`, `Pagination`) accept `linkComponent`.
In a Next.js app, wrap them once in a tiny client adapter that passes Next's
`Link` (for example `AppLinkButton`). These adapters are expected in every app
and are not duplicated components. Do not intercept clicks with
`preventDefault` plus a router push: that breaks modifier clicks and prefetch.

## Compatibility

| Technology | Compatibility |
| --- | --- |
| React | 19 |
| Tailwind CSS | 4 (optional for token-only consumers) |
| Next.js | Optional; no Next.js dependency |

Dark tokens follow `prefers-color-scheme: dark`; set `data-theme="dark"` on an element to force dark tokens, or `data-theme="light"` to force light tokens.

The neutral palette is provisional and has no brand identity. Semver policy: patch releases fix bugs, minor releases add backward-compatible features, and major releases may break the API or token contract.

## Local package validation

Run `npm pack --dry-run` to inspect the package contents. Avoid `npm link`, which can load a second React copy and cause invalid hook/runtime behavior in consumers.

## Components

Three levels, all exported from the package root:

- `ui`: Avatar, AsyncCombobox, Badge, Button, Checkbox, Code, Collapsible, DropdownMenu, FileInput, Indicator, Input, Kbd, LinkButton, Popover, RadioGroup, Select, Sheet, Slider, StatusDot, Switch, Table, Tabs, ToggleGroup, Tooltip.
- `patterns`: AccountMenu, AccountMenuActionItem, ActionFeedback, ActionForm, ButtonGroup, Callout, Card, ChartTile, CodeBlock, ContextBreadcrumb, EmptyState, Field, InputGroup, ListItem, LocaleMenuItems, MessageBubble, MessageThread, MiniBarChart, SearchInput, SidebarNav, SortableHead, StatTile, Steps, SystemEventRow, Toolbar.
- `layout`: AppShell, AsidePanel, PageContainer, PageHeader, Sidebar, SidebarNav, SubNav, TopBar.

Components only consume semantic tokens (`--ui-*`). See `docs/adr/0002-component-library.md` for the decisions and `docs/certification/` for the coverage audit and certification report.

## Development

```sh
npm install
npm run storybook        # component workbench on http://localhost:6006
npm test                 # unit tests (Vitest + Testing Library)
npm run lint && npm run typecheck && npm run build && npm run check:package
npm run test:visual      # builds Storybook and compares every story with e2e/visual.spec.ts-snapshots
npm run test:visual:update   # regenerate the visual baselines after an intended change
```

Visual baselines are rendered with Google Chrome on macOS (`-chrome-darwin` suffix) and are not run in CI; regenerate them on the same platform.
