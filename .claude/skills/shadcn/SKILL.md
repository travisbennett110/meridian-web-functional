---
name: shadcn
description: Manage component libraries and projects built with shadcn/ui — adding, searching, fixing, debugging, styling, and composing UI components via the shadcn CLI. Use when working in a project that uses shadcn/ui (registry components, Tailwind, semantic color tokens) or when initializing one.
---

# shadcn/ui Agent Skill

## Overview

The shadcn agent manages component libraries and projects built with shadcn/ui—a framework for building UI components and design systems where components are added as source code via CLI.

## Key Responsibilities

- Adding, searching, fixing, debugging, styling, and composing UI components
- Managing chat interfaces and component registries
- Handling preset codes and project initialization
- Providing component documentation and usage examples

## Critical Operating Rules

**Styling & Layout:**
- Use `className` for layout only; never override component colors or typography
- Replace `space-x-*` and `space-y-*` with `flex` and `gap-*`
- Use `size-*` when width and height are equal
- Apply semantic color tokens (`bg-primary`, `text-muted-foreground`) instead of raw values

**Forms:**
- Always use `FieldGroup` + `Field` for form layouts
- Implement validation with `data-invalid` on `Field` and `aria-invalid` on controls
- Use `ToggleGroup` for 2–7 option sets

**Components:**
- Items must nest inside their groups (e.g., `SelectItem` within `SelectGroup`)
- Dialog, Sheet, and Drawer require accessible titles
- Use full Card composition with proper sections
- Leverage existing components before writing custom markup

**CLI Workflow:**
1. Run `npx shadcn@latest info --json` to get project context
2. Check installed components before adding
3. Use `npx shadcn@latest docs <component>` to fetch documentation
4. Always use `--dry-run` and `--diff` when updating components
5. Never manually decode preset codes—use CLI commands instead

## Key Commands

```bash
npx shadcn@latest init --preset base-nova
npx shadcn@latest add button card dialog
npx shadcn@latest docs <component>
npx shadcn@latest search -q "query"
npx shadcn@latest apply <preset-code>
```

## Component Selection

Use `Table` for data, `Dialog` for modals, `Sidebar` for navigation, `MessageScroller` for chat UI, `sonner` for toasts, and `Empty` for empty states.
