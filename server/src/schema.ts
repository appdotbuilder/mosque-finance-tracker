
import { z } from 'zod';

// Transaction type enum
export const transactionTypeSchema = z.enum(['income', 'expense']);
export type TransactionType = z.infer<typeof transactionTypeSchema>;

// User role enum
export const userRoleSchema = z.enum(['public', 'bendahara']);
export type UserRole = z.infer<typeof userRoleSchema>;

// Transaction schema
export const transactionSchema = z.object({
  id: z.number(),
  type: transactionTypeSchema,
  amount: z.number().positive(),
  date: z.coerce.date(),
  description: z.string(),
  category: z.string(),
  source_destination: z.string(), // Source for income, destination for expense
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
  created_by: z.number() // User ID who created the transaction
});

export type Transaction = z.infer<typeof transactionSchema>;

// User schema
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  role: userRoleSchema,
  created_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// Input schema for creating transactions
export const createTransactionInputSchema = z.object({
  type: transactionTypeSchema,
  amount: z.number().positive(),
  date: z.coerce.date(),
  description: z.string().min(1),
  category: z.string().min(1),
  source_destination: z.string().min(1),
  created_by: z.number()
});

export type CreateTransactionInput = z.infer<typeof createTransactionInputSchema>;

// Input schema for updating transactions
export const updateTransactionInputSchema = z.object({
  id: z.number(),
  type: transactionTypeSchema.optional(),
  amount: z.number().positive().optional(),
  date: z.coerce.date().optional(),
  description: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  source_destination: z.string().min(1).optional()
});

export type UpdateTransactionInput = z.infer<typeof updateTransactionInputSchema>;

// Filter schema for reports
export const reportFilterSchema = z.object({
  month: z.number().min(1).max(12).optional(),
  year: z.number().min(1900).optional(),
  type: transactionTypeSchema.optional(),
  category: z.string().optional()
});

export type ReportFilter = z.infer<typeof reportFilterSchema>;

// Financial report schema
export const financialReportSchema = z.object({
  total_income: z.number(),
  total_expense: z.number(),
  net_balance: z.number(),
  income_by_category: z.record(z.string(), z.number()),
  expense_by_category: z.record(z.string(), z.number()),
  transactions: z.array(transactionSchema),
  period: z.object({
    month: z.number().optional(),
    year: z.number().optional()
  })
});

export type FinancialReport = z.infer<typeof financialReportSchema>;

// Input schema for creating users
export const createUserInputSchema = z.object({
  username: z.string().min(1),
  role: userRoleSchema
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;
