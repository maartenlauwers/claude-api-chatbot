'use server'

import { createClaudeController } from "../infra/claude"

export const actionSendMessage = async (message: string): Promise<string> => {
    const claude = createClaudeController()
    return await claude.sendMessage(message) ?? 'NO RESPONSE'
}