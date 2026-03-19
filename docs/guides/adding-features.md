# Adding Features Guide

## Creating a New Feature

1. Create the feature directory structure:

```bash
mkdir -p apps/mobile/src/features/{name}/{api,components,hooks,stores,types,utils}
```

2. Create the barrel export (`index.ts`):

```typescript
export { useMyFeature } from "./hooks/use-my-feature";
export { MyComponent } from "./components/my-component";
```

3. Add API hooks using TanStack Query:

```typescript
// api/use-get-items.ts
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/config/supabase";

export function useGetItems() {
  return useQuery({
    queryKey: ["items"],
    queryFn: async () => {
      const { data, error } = await supabase.from("items").select("*");
      if (error) throw error;
      return data;
    },
  });
}
```

4. Add a Zustand store if needed:

```typescript
// stores/my-store.ts
import { create } from "zustand";

interface MyStoreState {
  count: number;
  increment: () => void;
}

export const useMyStore = create<MyStoreState>()((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
```

## Adding a Database Table

1. Create a migration:

```bash
npx supabase migration new add_items_table
```

2. Write the SQL with RLS policies
3. Run the migration: `pnpm db:reset`
4. Regenerate types: `pnpm db:types`

## Adding a tRPC Router

1. Create the router in `packages/api/src/trpc/routers/`
2. Add it to the root router in `packages/api/src/trpc/router.ts`
3. Types are automatically inferred end-to-end
