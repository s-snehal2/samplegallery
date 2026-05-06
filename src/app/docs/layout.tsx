// src/app/docs/layout.tsx
import { Footer, Layout, Navbar } from "nextra-theme-docs";
import { Banner, Search } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import "nextra-theme-docs";
import "nextra-theme-docs/style.css";

export default async function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pageMap = await getPageMap("/docs");

  const banner = (
    <Banner storageKey="some-key">Gallery 3.0 is released 🎉</Banner>
  );
  const navbar = <Navbar logo={<b>CMC GALLERY</b>} />;
  const footer = <Footer>MIT {new Date().getFullYear()} © CMC GALLERY.</Footer>;

  return (
    <Layout
      banner={banner}
      navbar={navbar}
      pageMap={pageMap}
      docsRepositoryBase="https://github.com/shuding/nextra/tree/main/docs"
      editLink={null}
      feedback={{ content: null }}
      footer={footer}
      search={<Search placeholder="Search Docs..." />}
      sidebar={{ defaultMenuCollapseLevel: 1 }}
    >
      {children}
    </Layout>
  );
}
