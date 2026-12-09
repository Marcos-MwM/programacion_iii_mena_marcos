declare function require(moduleName: string): any;

const { execSync }: {
  execSync: (command: string, options: object) => string;
} =
  require("node:child_process");

function obtenerVersion(comando: string): string {
  try {
    const salida = execSync(comando, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });

    return String(salida).trim().split("\n")[0];
  } catch {
    return "No está instalado o no se encontró en PATH";
  }
}

const saludo: string = "hola mundo!";
console.log(saludo);
console.log(`Versión de Java: ${obtenerVersion("java -version 2>&1")}`);
console.log(`Versión de TypeScript: ${obtenerVersion("npx tsc --version")}`);