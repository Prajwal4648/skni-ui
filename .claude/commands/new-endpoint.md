# New API Endpoint

Add a typed API function and a matching React Query hook.
Usage: `/new-endpoint <resource> <action>`

Example: `/new-endpoint entries list` → `getEntries()` + `useEntries()`

## Steps

1. Add the response type to `src/types/<resource>.ts` (create if it doesn't exist):
   ```ts
   export interface <Resource> {
     id: string;
     // fields matching the backend response
   }
   ```

2. Add the API function to `src/api/<resource>.ts` (create if it doesn't exist):
   ```ts
   import { api } from './index'; // the shared axios instance
   import type { <Resource> } from '@/types/<resource>';

   export async function get<Resources>(): Promise<<Resource>[]> {
     const { data } = await api.get('/<resources>');
     return data;
   }
   ```

3. Add (or extend) the hook in `src/hooks/use<Resources>.ts`:
   ```ts
   import { useQuery } from '@tanstack/react-query';
   import { get<Resources> } from '@/api/<resource>';

   export function use<Resources>() {
     return useQuery({
       queryKey: ['<resources>'],
       queryFn: get<Resources>,
     });
   }
   ```

## Rules
- All API calls go through the shared axios instance from `src/api/index.ts`
- Type the response — no `any`
- Query keys must be consistent: use `['<resource>']` for lists, `['<resource>', id]` for singles
- Mutations use `useMutation` in the same hook file, not in components

After creating the files, ask what the exact endpoint path and response shape are.
