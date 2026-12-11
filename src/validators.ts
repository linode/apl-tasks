import dotenv from 'dotenv'
import { bool, cleanEnv as clean, json, num, str, ValidatorSpec } from 'envalid'

const { env } = process

// const arrString: ValidatorSpec<string[]> = makeValidator((x) => {
//   return JSON.parse(x) as string[]
// })

export const CERT_ROTATION_DAYS = num({ desc: 'The amount of days for the cert rotation', default: 75 })
export const DOMAINS = json({ desc: 'A list of domains and their cert status' })
export const HARBOR_BASE_URL = str({ desc: 'The harbor core service URL' })
export const HARBOR_BASE_URL_PORT = str({ desc: 'The harbor core service URL port' })
export const HARBOR_BASE_REPO_URL = str({ desc: 'The harbor repository base URL' })
export const HARBOR_OPERATOR_NAMESPACE = str({ desc: 'The harbor operator namespace' })
export const HARBOR_SYSTEM_NAMESPACE = str({ desc: 'The harbor system namespace' })
export const HARBOR_SYSTEM_ROBOTNAME = str({ desc: 'The harbor system robot account name', default: 'harbor' })
export const HARBOR_PASSWORD = str({ desc: 'The harbor admin password' })
export const HARBOR_USER = str({ desc: 'The harbor admin username' })
export const NODE_EXTRA_CA_CERTS = str({ default: undefined })
export const NODE_TLS_REJECT_UNAUTHORIZED = bool({ default: true })
export const OIDC_USER_CLAIM = str({ desc: 'Claim name containing username values', default: 'email' })
export const OIDC_AUTO_ONBOARD = bool({ desc: 'Wether users should be automatically onboarded', default: true })
export const OTOMI_VALUES = json({
  desc: 'The main values such as cluster.* otomi.* teamConfig.*',
  default: JSON.stringify({}),
})
export const OTOMI_SCHEMA_PATH = str({ desc: 'The path to the values-schema.yaml schema file' })
export const OTOMI_ENV_DIR = str({ desc: 'The path to the otomi-values folder' })
export const OTOMI_FLAGS = json({ default: '{}' })
export const REGION = str({ desc: 'The cloud region' })
export const SECRETS_NAMESPACE = str({ desc: 'The namespace of the TLS secrets', default: 'istio-system' })
export const WAIT_URL = str({ desc: 'The URL to wait for.' })
export const WAIT_HOST = str({ desc: 'The HOST header that goes with the url to wait for.', default: undefined })
export const WAIT_OPTIONS = json({ desc: 'The waitTillAvailable options', default: '{}' })

// export env
export function cleanEnv<T>(validators: { [K in keyof T]: ValidatorSpec<T[K]> }): any {
  // skip loading local .env in test context, and instead load the sample env
  if (process.env.NODE_ENV === 'test') {
    dotenv.config({ path: '.env.sample' })
  } else {
    dotenv.config()
  }
  return clean(env, validators) as any
}

// And to avoid npm trying to check for updates
process.env.NO_UPDATE_NOTIFIER = 'true'
