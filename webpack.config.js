const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { Generator } = require("webpack");
const { watchFile } = require("fs");

module.exports = {
  entry: {
    main: "./src/scripts/index.js",
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    clean: true,
  },

  mode: "development",

  devServer: {
    static:{ 
    directory: path.resolve(__dirname, "dist"),
    },
    compress:true,
    port: 8080, // you can change this if needed
    open: true, // auto-opens browser
    hot: true, // enables HMR (Hot Module Replacement)
   
  },
  target: ["web", "es5"],
  module: {
    rules: [
      {
        test: /\.js$/,
        loader: "babel-loader",
        exclude: "/node_modules/",
      },
      {
        test: /\.css$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: "css-loader",
            options: {
              importLoaders: 1,
            },
          },
          "postcss-loader",
        ],
      },
      {
        test: /\.(png|svg|jpg|jpeg|webp|gif)$/i,
        type: "asset/resource",
          generator: {
          filename: 'images/[name][ext]'

        }

      },
{
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
         type: "asset/resource",
          generator: {
          filename: 'fonts/[name][ext]'

        }
       
      },

    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      filename: 'index.html',
      template: "./src/index.html",
      favicon: "./src/images/favicon.ico",
    }),
    
    new MiniCssExtractPlugin(),
  ],
};