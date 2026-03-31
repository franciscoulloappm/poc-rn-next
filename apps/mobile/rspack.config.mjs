import path from 'path';
import { fileURLToPath } from 'url';
import * as Repack from '@callstack/repack';
import { ModuleFederationPlugin } from '@module-federation/enhanced/rspack';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default (env) => {
  const { platform, mode, devServer } = env;

  return {
    mode,
    context: __dirname,
    entry: './index.js',
    resolve: {
      ...Repack.getResolveOptions(platform),
    },
    module: {
      rules: [
        ...Repack.getJsTransformRules(),
        ...Repack.getAssetTransformRules(),
      ],
    },
    plugins: [
      new Repack.RepackPlugin({
        platform,
        devServer,
      }),
      new ModuleFederationPlugin({
        name: 'mobileHost',
        remotes: {
          pointsCalculator: `pointsCalculator@http://localhost:3000/remoteEntry.js`,
        },
        shared: {
          react: {
            singleton: true,
            requiredVersion: '^18.3.0',
            eager: true,
          },
          'react-native': {
            singleton: true,
            requiredVersion: '^0.76.0',
            eager: true,
          },
        },
      }),
    ],
  };
};