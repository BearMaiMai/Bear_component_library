import babel from "@rollup/plugin-babel";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import { terser } from "rollup-plugin-terser";
import peerDepsExternal from "rollup-plugin-peer-deps-external";
import typescript from "@rollup/plugin-typescript";
import postcss from "rollup-plugin-postcss";
import fs from 'fs';
import path from 'path';

// 生成哈希值的函数
function generateHash() {
  return Math.random().toString(36).substring(2, 8);
}

// 获取当前时间戳
const timestamp = new Date().getTime();
const hash = generateHash();

// 文件名
const esmFilename = `${hash}.esm.js`;
const cjsFilename = `${hash}.cjs.js`;

// 清空lib目录
function cleanLibDir() {
  return {
    name: 'clean-lib-dir',
    buildStart() {
      const libDir = path.resolve('./lib');
      
      // 检查lib目录是否存在
      if (fs.existsSync(libDir)) {
        // 读取lib目录中的所有文件和子目录
        const files = fs.readdirSync(libDir);
        
        // 删除每个文件和子目录
        for (const file of files) {
          const filePath = path.join(libDir, file);
          
          // 如果是目录，递归删除
          if (fs.statSync(filePath).isDirectory()) {
            // 使用fs.rm代替fs.rmdir，避免弃用警告
            if (fs.rmSync) {
              fs.rmSync(filePath, { recursive: true, force: true });
            } else {
              // 兼容旧版Node.js
              fs.rmdirSync(filePath, { recursive: true });
            }
          } else {
            // 否则直接删除文件
            fs.unlinkSync(filePath);
          }
        }
        
        console.log('Cleaned lib directory');
      } else {
        // 如果lib目录不存在，创建它
        fs.mkdirSync(libDir);
        console.log('Created lib directory');
      }
    }
  };
}

// 构建完成后更新package.json
function updatePackageJson() {
  return {
    name: 'update-package-json',
    writeBundle() {
      const packageJsonPath = path.resolve('./package.json');
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      
      packageJson.main = `lib/${cjsFilename}`;
      packageJson.module = `lib/${esmFilename}`;
      
      fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
      console.log('Updated package.json with new file names');
    }
  };
}

export default {
  input: "src/index.ts", // 入口文件
  output: [
    {
      file: `lib/${esmFilename}`, // ES模块输出，带哈希值
      format: "es",
      sourcemap: true, // 生成SourceMap
    },
    {
      file: `lib/${cjsFilename}`, // CommonJS输出，带哈希值
      format: "cjs",
      sourcemap: true,
    },
  ],
  plugins: [
    cleanLibDir(), // 清空lib目录
    peerDepsExternal(), // 自动排除peerDependencies
    resolve({ extensions: [".js", ".jsx", ".ts", ".tsx"] }), // 解析node_modules模块
    typescript({
      tsconfig: "./tsconfig.json", // 指定 TS 配置文件
      declaration: true, // 启用类型声明文件生成
      declarationDir: "lib", // 将类型声明文件放在与JS文件相同的lib目录中
      jsx: "react", // 启用 JSX 支持
      noEmitOnError: true, // 确保 TS 错误时终止构建，避免生成无效 JS 文件
    }),
    postcss({
      sass:{
        api:'modern-compiler'
      },
      inject: true, // 关键：将 CSS 注入 JS 中
      modules: false, // 禁用 CSS Modules 以避免 hash 函数问题
      extract: false, // 禁止生成独立 CSS 文件
    }),
    commonjs(), // 转换CommonJS为ES模块
    babel({
      babelHelpers: "bundled",
      exclude: "node_modules/**", // 排除node_modules
    }),
    terser(), // 代码压缩
    updatePackageJson(), // 更新package.json中的文件引用
  ],
  external: ["react", "react-dom", "ahooks"], // 保持外部依赖
};