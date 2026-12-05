import rawConfig from '../../wedding.config.json'
import { validateConfig } from '../utils/validateConfig'
import type { WeddingConfig } from './weddingConfig.types'

export const weddingConfig = rawConfig as unknown as WeddingConfig

export const configCheck = validateConfig(weddingConfig)

if (configCheck.errors.length > 0) {
  console.error('wedding.config.json has problems:\n- ' + configCheck.errors.join('\n- '))
}