import rawConfig from '../../wedding.config.json'
import { validateConfig } from '../utils/validateConfig'
import { validateProgramme } from '../utils/validateProgramme'
import type { WeddingConfig } from './weddingConfig.types'

export const weddingConfig = rawConfig as unknown as WeddingConfig

const general = validateConfig(weddingConfig)
const programme = validateProgramme(weddingConfig)

export const configCheck = {
  errors: [...general.errors, ...programme.errors],
  warnings: [...general.warnings, ...programme.warnings],
}

if (configCheck.errors.length > 0) {
  console.error('wedding.config.json has problems:\n- ' + configCheck.errors.join('\n- '))
}