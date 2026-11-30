// What this package adds to the documentation site: the reference of its API, written by TypeDoc from the source.
import starlightTypeDoc, { typeDocSidebarGroup } from 'starlight-typedoc'

export default {
  plugins: [
    starlightTypeDoc({
      entryPoints: ['../src/index.ts'],
      tsconfig: '../tsconfig.json',
      output: 'reference',
      sidebar: { label: 'Reference', collapsed: false },
      typeDoc: {
        // The README is not part of the reference: the guide and the home page say what it says
        readme: 'none',
        excludeExternals: true,
        skipErrorChecking: true,
      },
    }),
  ],
  sidebar: [typeDocSidebarGroup],
}
