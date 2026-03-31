import { composePlugins, withNx, withReact } from '@nx/rspack';
import { ModuleFederationPlugin } from '@module-federation/enhanced/rspack';

export default composePlugins(withNx(), withReact(), (config) => {
  config.plugins?.push(
    new ModuleFederationPlugin({
      name: 'pointsCalculator',
      filename: 'remoteEntry.js',
      exposes: {
        './Calculator': './src/components/Calculator.tsx',
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: '^18.3.0',
          eager: false,
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '^18.3.0',
          eager: false,
        },
      },
    })
  );

  config.devServer = {
    ...config.devServer,
    port: 3000,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  };

  return config;
});