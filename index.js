#! /usr/bin/env node

import { program } from "commander";
import execute from "./lib/execute.js";

program
  .argument("<fileName>", "name of the pdf file to be compressed")
  .option(
    "--vl, --vlow",
    "minimal compression, highest quality (300 dpi), best in professional settings, 'prepress' in compress-pdf",
  )
  .option(
    "--l, --low",
    "low compression, high quality (300 dpi), best for everyday use, 'printer' in compress-pdf",
  )
  .option(
    "--h, --high",
    "medium compression and quality (150 dpi), 'ebook' in compress-pdf",
  )
  .option(
    "--vh, --vhigh",
    "highest compression, lowest qulaity (72 dpi), 'screen' in compress-pdf",
  )
  .addHelpText(
    "after",
    `\nExample usage: 
  squish --h example
  squish --vlow example.pdf`,
  )
  .action((fileName, options) => {
    execute(fileName, options);
  });

program.parse();
