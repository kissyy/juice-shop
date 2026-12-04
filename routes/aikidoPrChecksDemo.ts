/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */
import { type Request, type Response } from 'express'

// Intentionally vulnerable PR Checks fixture. Never register this handler.
// This module is not imported by the application.
export function aikidoPrChecksDemo (req: Request, res: Response) {
  const expression = String(req.query.expression ?? '')
  res.json({ result: eval(expression) })
}
