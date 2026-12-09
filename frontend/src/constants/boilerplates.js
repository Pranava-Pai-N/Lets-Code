export const LANGUAGE_BOILERPLATES = {
  "C": "// C (GCC/Clang)\n#include <stdio.h>\n\nint main() {\n    // Write C code here\n    printf(\"Hello, World!\\n\");\n    return 0;\n}",
  "C++": "// C++ (GCC/Clang)\n#include <iostream>\n#include <vector>\n\nint main() {\n    // Fast I/O (optional, but good practice)\n    std::ios_base::sync_with_stdio(false);\n    std::cin.tie(NULL);\n    \n    // Write C++ code here\n    std::cout << \"Hello, World!\" << std::endl;\n    return 0;\n}",
  "C#": "// C# (Mono 6.6.0.161)\nusing System;\n\npublic class Program\n{\n    public static void Main(string[] args)\n    {\n        // Write C# code here\n        Console.WriteLine(\"Hello, World!\");\n        \n        // Example of reading input:\n        // string line = Console.ReadLine();\n    }\n}",
  "Go": "// Go (1.13.5)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    // Write Go code here\n    fmt.Println(\"Hello, World!\")\n}",
  "Java": "// Java (OpenJDK 13.0.1)\nimport java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Write Java code here\n        System.out.println(\"Hello, World!\");\n        \n        // Example of reading input:\n        // Scanner scanner = new Scanner(System.in);\n        // String line = scanner.nextLine();\n    }\n}",
  "JavaScript": "// JavaScript (Node.js 12.14.0)\n\n// Write JavaScript code here\nconsole.log(\"Hello, World!\");\n\n// To read input from stdin (typical for competitive programming):\n// const fs = require('fs');\n// const input = fs.readFileSync(0, 'utf8').trim().split('\\n');",
  "Kotlin": "// Kotlin (1.3.70)\n\nfun main() {\n    // Write Kotlin code here\n    println(\"Hello, World!\")\n    \n    // Example of reading input:\n    // val line = readLine()\n}",
  "Python": "# Python (3.8.1)\n\n# Write Python code here\nprint(\"Hello, World!\")\n\n# Example of reading input:\n# line = input()",
  "Python 2": "# Python (2.7.17)\n\n# Write Python 2 code here\nprint \"Hello, World!\"\n\n# Example of reading input:\n# line = raw_input()",
  "R": "# R (4.0.0)\n\n# Write R code here\ncat(\"Hello, World!\\n\")\n\n# Example of reading input:\n# input_var <- scan(what=\"\", nmax=1)",
  "Rust": "// Rust (1.40.0)\n\nfn main() {\n    // Write Rust code here\n    println!(\"Hello, World!\");\n    \n    // Example of reading input:\n    // let mut input = String::new();\n    // std::io::stdin().read_line(&mut input).expect(\"Failed to read line\");\n}",
  "TypeScript": "// TypeScript (3.7.4)\n\n// Write TypeScript code here\nfunction greet(name: string): void {\n    console.log(`Hello, ${name}!`);\n}\n\ngreet(\"World\");"
}
