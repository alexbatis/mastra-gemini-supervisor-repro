import { Agent } from '@mastra/core/agent'

const getModel = (provider: 'google' | 'vercel' | 'openrouter') => {
  const modelId = 'google/gemini-3.1-flash-lite' as const
  return provider === 'google' ? modelId : (`${provider}/${modelId}` as const)
}

// const model = getModel('google') // works
// const model = getModel('vercel') // works
const model = getModel('openrouter') // error: INVALID_ARGUMENT, GenerateContentRequest.tools[0].function_declarations[0].parameters.required[0]: property is not defined

const subAgent = new Agent({
  id: 'sub-agent',
  name: 'Sub Agent',
  instructions: 'You are a specialized agent',
  model
})

const supervisorAgent = new Agent({
  id: 'supervisor-agent',
  name: 'Supervisor Agent',
  instructions: 'You are a helpful assistant',
  model,
  agents: { subAgent }
})

console.log('Generating response...')

const response = await supervisorAgent.generate('hello')
console.log(response.text)
