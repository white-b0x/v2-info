# ETCswap V2 Info

Analytics dashboard for [ETCswap V2](https://etcswap.org) on Ethereum Classic.

## To Start Development

### Installing dependencies
```bash
yarn
```

### Running locally
```bash
yarn start
```

### Building for production
```bash
yarn build
```

## Configuration

Before running, configure the following environment variables in `.env`:

```
REACT_APP_SUBGRAPH_URL=<your-etcswap-v2-subgraph-url>
REACT_APP_FACTORY_ADDRESS=<deployed-factory-address>
REACT_APP_GRAPH_HEALTH_URL=<your-graph-node-health-endpoint>
REACT_APP_BLOCK_SUBGRAPH_URL=<etc-blocks-subgraph-url>
```

## Post-Deployment TODO

After deploying ETCswap V2 contracts and subgraph:

1. Update `src/constants/index.js` with actual factory address
2. Update `src/apollo/client.js` with actual subgraph URLs
3. Configure token lists and blacklists as needed

## Links

- ETCswap V2 App: https://v2.etcswap.org
- ETCswap V3 Info: https://v3-info.etcswap.org
- Documentation: https://docs.etcswap.org

Note: ETCswap does not include V1 due to critical security vulnerabilities in that version.
