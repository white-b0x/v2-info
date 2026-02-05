// TODO: Update with deployed ETCswapV2Factory address
// See: config in v2-subgraph/config/etc/config.json
export const FACTORY_ADDRESS = process.env.REACT_APP_FACTORY_ADDRESS || 'TODO_DEPLOY_FACTORY'

export const BUNDLE_ID = '1'

export const timeframeOptions = {
  WEEK: '1 week',
  MONTH: '1 month',
  // THREE_MONTHS: '3 months',
  // YEAR: '1 year',
  HALF_YEAR: '6 months',
  ALL_TIME: 'All time',
}

// token list urls to fetch tokens from - use for warnings on tokens and pairs
// TODO: Configure ETCswap token list when available
export const SUPPORTED_LIST_URLS__NO_ENS = [
  // 'https://tokens.etcswap.org',
]

// hide from overview list (ETC-specific, configure as needed)
export const TOKEN_BLACKLIST = []

// pair blacklist (ETC-specific, configure as needed)
export const PAIR_BLACKLIST = []

// warnings to display if page contains info about blocked token
export const BLOCKED_WARNINGS = {}

/**
 * For tokens that cause errors on fee calculations
 */
export const FEE_WARNING_TOKENS = []

export const UNTRACKED_COPY = 'Derived USD values may be inaccurate without liquid stablecoin or ETC pairings.'

// pairs that should be tracked but aren't due to lag in subgraph (ETC-specific)
export const TRACKED_OVERRIDES_PAIRS = []

// tokens that should be tracked but aren't due to lag in subgraph (ETC-specific)
// all pairs that include token will be tracked
export const TRACKED_OVERRIDES_TOKENS = []
