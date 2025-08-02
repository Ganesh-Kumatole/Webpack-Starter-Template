/**
 * Webpack Configuration
 *
 * This file configures webpack to bundle the project's assets.
 * For a detailed guide, refer to the official webpack documentation:
 * https://webpack.js.org/concepts/
 */

import path from 'path';
import { fileURLToPath } from 'url';
import htmlWebpackPlugin from 'html-webpack-plugin';
import miniCssExtrachPlugin from 'mini-css-extract-plugin';
import { CleanWebpackPlugin } from 'clean-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  // Entry point for the application
  entry: './src/js/index.js',

  // Output configuration for bundled files
  output: {
    filename: 'js/bundle-[contenthash].js',
    path: path.resolve(__dirname, 'dist'),
  },

  // Module rules for handling different file types
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [miniCssExtrachPlugin.loader, 'css-loader'],
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: ['babel-loader'],
      },
      {
        test: /\.(png|jpg|svg|jpeg|gif)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'assets/images/[name]-[hash][ext]',
        },
      },
    ],
  },

  // Plugins for extending webpack's functionality
  plugins: [
    new htmlWebpackPlugin({
      title: 'Webpack Template',
      template: './src/index.html',
    }),
    new miniCssExtrachPlugin({
      filename: 'css/style-[contenthash].css',
    }),
    new CleanWebpackPlugin(),
  ],

  // Development server configuration
  devServer: {
    static: './dist',
    hot: true,
  },
};