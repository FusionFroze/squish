import path from "node:path";
import chalk from "chalk";
import fs from "node:fs";
import { compress } from "compress-pdf";
import yoctoSpinner from "yocto-spinner";

export default async function execute(fileName, options) {
  const sanitizedFileName = fileName.split(".")[0];
  const pathName = path.resolve(process.cwd(), `${sanitizedFileName}.pdf`);

  if (!fs.existsSync(pathName)) {
    console.error(
      chalk.red(
        `No PDF file exists named '${fileName}' in the current directory`,
      ),
    );
    process.exit(1);
  }

  const writePathName = path.resolve(
    process.cwd(),
    `${sanitizedFileName}_compressed.pdf`,
  );

  const flag = Object.keys(options);

  function saveCompressedPdf(pdf) {
    try {
      fs.writeFileSync(writePathName, pdf);
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false };
    }
  }

  async function compressPdf(res, spinnerText) {
    const spinner = yoctoSpinner({ text: spinnerText }).start();

    const buffer = await compress(pathName, { resolution: res });

    const { success } = saveCompressedPdf(buffer);

    spinner.stop();

    if (success) {
      console.log(chalk.blueBright("PDF compressed successfully"));
      process.exit(0);
    } else {
      process.exit(1);
    }
  }

  if (flag.length === 0) {
    await compressPdf("default", "default compression...");
  }

  switch (flag[0]) {
    case "vlow":
      await compressPdf("prepress", "very low compression...");
      break;

    case "low":
      await compressPdf("printer", "low compression...");
      break;

    case "high":
      await compressPdf("ebook", "high compression...");
      break;

    case "vhigh":
      await compressPdf("screen", "highest compression...");
      break;
  }
}
