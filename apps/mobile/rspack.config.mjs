import { fileURLToPath } from 'url';
import * as Repack from '@callstack/repack';
import { ExpoModulesPlugin } from '@callstack/repack-plugin-expo-modules';
import { NativeWindPlugin } from '@callstack/repack-plugin-nativewind';
import { ReanimatedPlugin } from '@callstack/repack-plugin-reanimated';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default (env) => {
  const { platform } = env;

  return {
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
      new Repack.RepackPlugin(),
      new ExpoModulesPlugin(),
      new NativeWindPlugin(),
      new ReanimatedPlugin(),
      new Repack.plugins.ModuleFederationPlugin({
        name: 'mobileHost',
        remotes: {
          pointsCalculator: `pointsCalculator@http://localhost:3000/remoteEntry.js`,
        },
        shared: {
          react: Repack.Federated.SHARED_REACT,
          'react-native': Repack.Federated.SHARED_REACT_NATIVE,
        },
      }),
    ],
  };
};