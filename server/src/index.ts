
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';

import { 
  createTransactionInputSchema,
  updateTransactionInputSchema,
  reportFilterSchema,
  createUserInputSchema
} from './schema';
import { createTransaction } from './handlers/create_transaction';
import { updateTransaction } from './handlers/update_transaction';
import { deleteTransaction, type DeleteTransactionInput } from './handlers/delete_transaction';
import { getTransactions } from './handlers/get_transactions';
import { getFinancialReport } from './handlers/get_financial_report';
import { createUser } from './handlers/create_user';
import { getUsers } from './handlers/get_users';
import { getCategories } from './handlers/get_categories';
import { z } from 'zod';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Transaction operations
  createTransaction: publicProcedure
    .input(createTransactionInputSchema)
    .mutation(({ input }) => createTransaction(input)),

  updateTransaction: publicProcedure
    .input(updateTransactionInputSchema)
    .mutation(({ input }) => updateTransaction(input)),

  deleteTransaction: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteTransaction(input)),

  getTransactions: publicProcedure
    .input(reportFilterSchema.optional())
    .query(({ input }) => getTransactions(input)),

  // Reports
  getFinancialReport: publicProcedure
    .input(reportFilterSchema.optional())
    .query(({ input }) => getFinancialReport(input)),

  // User management
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),

  getUsers: publicProcedure
    .query(() => getUsers()),

  // Utility endpoints
  getCategories: publicProcedure
    .query(() => getCategories()),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();
