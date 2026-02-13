import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="border-t py-12 bg-muted/20">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-lg">Subscribe to our newsletter</h3>
          <p className="text-sm text-muted-foreground">
            Get the latest updates on new products and upcoming sales.
          </p>
          <NewsletterForm />
        </div>
        <div className="flex flex-col items-center md:items-end gap-4">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-right">
            Built by{" "}
            <a
              href="https://twitter.com/shadcn"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-4"
            >
              Antigravity
            </a>
            . The source code is available on{" "}
            <a
              href="https://github.com/shadcn-ui/ui"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-4"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
