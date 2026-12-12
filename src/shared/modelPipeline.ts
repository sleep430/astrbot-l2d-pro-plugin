import type { CubismModelInfo } from '../utils/cubism'
import type { Live2DClickSettings, Live2DClickZone } from './modelClick'

export type PipelineRequest =
  | { kind: 'inspect' }
  | { kind: 'area'; id: string; settings: Live2DClickSettings }
  | { kind: 'zone'; zone: Live2DClickZone; settings: Live2DClickSettings }
  | { kind: 'motion'; group: string; index: number }
  | { kind: 'expression'; id: string }
  | { kind: 'tracking'; x: number; y: number }
  | { kind: 'perform'; group: string; index: number; id: string }
export type PipelineResult = {
  success: boolean
  error?: string
  info?: CubismModelInfo
  output?: string[]
}
export type PipelineMessage = { requestId: string; request: PipelineRequest }
export type PipelineReply = { requestId: string; result: PipelineResult }
