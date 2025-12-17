const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  mode: 'production',
  entry: './src/theme.css',
  output: {
    path: path.resolve(__dirname),
    filename: 'build.tmp.js',
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: 'css-loader',
            options: {
              import: true,
              url: true,
            },
          },
        ],
      },
      {
        test: /\.webp$/,
        type: 'asset/inline',
      },
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: 'theme.css',
    }),
  ],
  performance: {
    maxAssetSize: 5000000,
    maxEntrypointSize: 5000000,
  },
};
