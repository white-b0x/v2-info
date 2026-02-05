import { ApolloClient } from 'apollo-client'
import { InMemoryCache } from 'apollo-cache-inmemory'
import { HttpLink } from 'apollo-link-http'

// TODO: Update these URLs after deploying the ETCswap V2 subgraph
// See: https://github.com/etcswap/v2-subgraph
const ETCSWAP_V2_SUBGRAPH_URL = process.env.REACT_APP_SUBGRAPH_URL || 'TODO_DEPLOY_SUBGRAPH'
const GRAPH_HEALTH_URL = process.env.REACT_APP_GRAPH_HEALTH_URL || 'TODO_DEPLOY_GRAPH_NODE'
const BLOCK_SUBGRAPH_URL = process.env.REACT_APP_BLOCK_SUBGRAPH_URL || 'TODO_DEPLOY_BLOCK_SUBGRAPH'

export const client = new ApolloClient({
  link: new HttpLink({
    uri: ETCSWAP_V2_SUBGRAPH_URL,
  }),
  cache: new InMemoryCache(),
  shouldBatch: true,
})

export const healthClient = new ApolloClient({
  link: new HttpLink({
    uri: GRAPH_HEALTH_URL,
  }),
  cache: new InMemoryCache(),
  shouldBatch: true,
})

// Note: ETCswap does not have V1 - V1 had critical security vulnerabilities
// This client is kept for compatibility but should not be used
export const v1Client = new ApolloClient({
  link: new HttpLink({
    uri: 'DEPRECATED_V1_NOT_DEPLOYED',
  }),
  cache: new InMemoryCache(),
  shouldBatch: true,
})

// TODO: Configure if staking analytics are needed
export const stakingClient = new ApolloClient({
  link: new HttpLink({
    uri: 'TODO_STAKING_SUBGRAPH',
  }),
  cache: new InMemoryCache(),
  shouldBatch: true,
})

export const blockClient = new ApolloClient({
  link: new HttpLink({
    uri: BLOCK_SUBGRAPH_URL,
  }),
  cache: new InMemoryCache(),
})
