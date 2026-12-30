export type DemoFileId = 'java' | 'python' | 'php' | 'sql' | 'config'

export interface DemoFile {
  id: DemoFileId
  name: string
  path: string
  tag: string
  color: string
  code: string
}

export const DEMO_FILES: Record<DemoFileId, DemoFile> = {
  java: {
    id: 'java',
    name: 'Main.java',
    path: 'app/src/main/java/com/larv/student/Main.java',
    tag: 'Java',
    color: '#cf8e6d',
    code: `package com.larv.student;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Your name: ");
        String name = in.nextLine();
        System.out.println("Hello, " + name + "!");
    }
}`,
  },
  python: {
    id: 'python',
    name: 'app.py',
    path: 'app/src/main/python/app.py',
    tag: 'Python',
    color: '#56a8f5',
    code: `# app.py — run with python3
name = input("Your name: ")

def greet(who: str) -> str:
    return f"Hello, {who}!"

print(greet(name))`,
  },
  php: {
    id: 'php',
    name: 'index.php',
    path: 'app/src/main/php/index.php',
    tag: 'PHP',
    color: '#b5b6e3',
    code: `<?php
// Served by the built-in PHP server
$name = trim($_GET['name'] ?? 'Gaza');
echo "<h1>Hello, {$name}!</h1>";
?>`,
  },
  sql: {
    id: 'sql',
    name: 'schema.sql',
    path: 'app/database/schema.sql',
    tag: 'SQL',
    color: '#2aacb8',
    code: `-- Find students by city
SELECT id, name, track
FROM students
WHERE city = 'Gaza'
ORDER BY name;`,
  },
  config: {
    id: 'config',
    name: 'config.larvey',
    path: 'app/config.larvey',
    tag: 'YAML',
    color: '#6aab73',
    code: `# Auto-run rules used by Larv Code
run:
  mode: auto
  entry: index.php
  server: php -S 127.0.0.1:8000
preview:
  port: 8000
# Missing runtimes install on demand`,
  },
}

export const WHITE_PAPER_SNIPPET = `<?php
// Served by the built-in PHP server
$name = trim($_GET['name'] ?? 'Gaza');
echo "<h1>Hello, {$name}!</h1>";
?>`
