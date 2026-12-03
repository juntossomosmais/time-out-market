import type { Linter } from 'eslint'

type Block = Linter.Config[]

export declare const readReactVersion: (cwd?: string) => string
export declare const ignores: Block
export declare const javascript: Block
export declare const typescript: Block
export declare const imports: Block
export declare const react: Block
export declare const a11y: Block
export declare const next: Block
export declare const sonar: Block
export declare const naming: Block
export declare const HYDRATION_RESTRICTED_SYNTAX: ReadonlyArray<{
  selector: string
  message: string
}>
export declare const hydration: Block
export declare const prettier: Block
export declare const createNextConfig: () => Block

declare const config: Block

export default config
