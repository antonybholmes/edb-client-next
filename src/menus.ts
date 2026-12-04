import GENE_CONVERT_APP from './components/pages/apps/genes/gene-convert/manifest.json'
import GSEA_BUBBLE_APP from './components/pages/apps/genes/gsea/bubble/manifest.json'
import EXT_GSEA_APP from './components/pages/apps/genes/gsea/ext-gsea/manifest.json'
import GSEA_PLOT_APP from './components/pages/apps/genes/gsea/gsea-plot/manifest.json'
import GSEA_WEB_APP from './components/pages/apps/genes/gsea/gsea-web/manifest.json'
import MOTIFS_APP from './components/pages/apps/genes/motifs/manifest.json'
import PATHWAY_APP from './components/pages/apps/genes/pathway/manifest.json'
import ANNOTATE_APP from './components/pages/apps/genomic/annotate/manifest.json'
import DNA_APP from './components/pages/apps/genomic/dna/manifest.json'
import OVERLAP_APP from './components/pages/apps/genomic/overlap/manifest.json'
import REV_COMP_APP from './components/pages/apps/genomic/rev-comp/manifest.json'
import HEATMAP_APP from './components/pages/apps/heatmap/manifest.json'
import HUBS_APP from './components/pages/apps/hubs/manifest.json'
import JOBS_DASHBOARD_APP from './components/pages/apps/jobs/dashboard/manifest.json'
import MATCALC_APP from './components/pages/apps/matcalc/manifest.json'
import NETWORK_APP from './components/pages/apps/network/manifest.json'
import SEQBROWSER_APP from './components/pages/apps/ngs/seq-browser/manifest.json'
import SINGLE_CELL_APP from './components/pages/apps/ngs/single-cell/manifest.json'
import LOLLIPOP_APP from './components/pages/apps/ngs/wgs/lollipop/manifest.json'
import ONCOPLOT_APP from './components/pages/apps/ngs/wgs/oncoplot/manifest.json'
import VARIANTS_APP from './components/pages/apps/ngs/wgs/variants/manifest.json'
import SANKEY_APP from './components/pages/apps/sankey/manifest.json'
import VENN_APP from './components/pages/apps/venn/manifest.json'
import VOLCANO_APP from './components/pages/apps/volcano/manifest.json'

import CRISPR_APP from './components/pages/apps/jobs/crispr/manifest.json'

export interface IAppHeaderLink {
  name: string
  abbr?: string
  description: string
  slug?: string
  mode?: string
  color?: string | string[]
  color2?: string
}

export interface IHeaderLink {
  name: string
  apps: IAppHeaderLink[]
}

export const HEADER_LINKS: IHeaderLink[] = [
  {
    name: 'Plot',
    apps: [
      {
        ...MATCALC_APP,
        slug: '/apps/matcalc',
        mode: 'prod',
      },
      {
        ...HEATMAP_APP,
        slug: '/apps/heatmap',
        mode: 'prod',
      },
      {
        name: 'Bio Draw',
        description: 'Draw biological diagrams.',
        slug: '/apps/bio-draw',
        mode: 'dev',
        color: '#6495ED',
      },
      {
        ...ONCOPLOT_APP,
        slug: '/apps/ngs/wgs/oncoplot',
        mode: 'prod',
      },
      {
        ...LOLLIPOP_APP,
        slug: '/apps/ngs/wgs/lollipop',
        mode: 'prod',
      },
      {
        ...VENN_APP,
        slug: '/apps/venn',
        mode: 'prod',
      },
      {
        ...SINGLE_CELL_APP,
        slug: '/apps/ngs/single-cell',
        mode: 'prod',
      },
      {
        ...SANKEY_APP,
        slug: '/apps/sankey',
        mode: 'prod',
      },
      {
        ...NETWORK_APP,
        slug: '/apps/network',
        mode: 'prod',
      },
      {
        ...VOLCANO_APP,
        slug: '/apps/volcano',
        mode: 'prod',
      },
    ],
  },
  {
    name: 'Jobs',
    apps: [
      {
        ...JOBS_DASHBOARD_APP,
        slug: '/apps/jobs/dashboard',
        mode: 'prod',
      },
      {
        ...CRISPR_APP,
        slug: '/apps/jobs/crispr',
        mode: 'dev',
      },
    ],
  },
  {
    name: 'Genes',
    apps: [
      {
        ...PATHWAY_APP,
        slug: '/apps/genes/pathway',
        mode: 'prod',
      },
      {
        ...MOTIFS_APP,
        slug: '/apps/genes/motifs',
        mode: 'prod',
      },
      {
        ...GENE_CONVERT_APP,
        slug: '/apps/genes/convert',
        mode: 'prod',
      },
      {
        ...GSEA_WEB_APP,
        slug: '/apps/genes/gsea-web',
        mode: 'dev',
      },
      {
        ...GSEA_PLOT_APP,
        slug: '/apps/genes/gsea-plot',
        mode: 'prod',
      },
      {
        ...EXT_GSEA_APP,

        slug: '/apps/genes/gsea/ext-gsea',
        mode: 'prod',
      },
      {
        ...GSEA_BUBBLE_APP,
        slug: '/apps/genes/gsea/bubble',
        mode: 'prod',
      },
    ],
  },
  {
    name: 'Genomic',
    apps: [
      {
        ...ANNOTATE_APP,
        slug: '/apps/genomic/annotate',
        mode: 'prod',
      },
      {
        ...OVERLAP_APP,
        slug: '/apps/genomic/overlap',
        mode: 'dev',
      },
      {
        ...DNA_APP,
        slug: '/apps/genomic/dna',
        mode: 'prod',
      },
      {
        ...REV_COMP_APP,
        slug: '/apps/genomic/rev-comp',
        mode: 'prod',
      },
      {
        ...HUBS_APP,
        slug: '/apps/hubs',
        mode: 'prod',
      },
      // {
      //   name: 'Fasta View',
      //   description: 'Display genomic sequences',
      //   slug: '/apps/genomic/fasta-view',
      //   mode: 'dev',
      // },
      {
        ...SEQBROWSER_APP,
        slug: '/apps/ngs/seq-browser',
        mode: 'prod',
      },
    ],
  },
  {
    name: 'WGS',
    apps: [
      {
        ...VARIANTS_APP,
        slug: '/apps/ngs/wgs/variants',
        mode: 'prod',
      },
    ],
  },
]

export const FOOTER_LINKS = [
  {
    title: 'Start Here',
    links: [
      {
        name: 'Blog',
        url: '/blog',
      },
      {
        name: 'Portfolios',
        url: '/portfolios',
      },
      {
        name: 'Calculators',
        url: '/calculators',
      },
    ],
  },
  {
    title: 'Community',
    links: [
      {
        name: 'Contact Us',
        url: '/contact',
      },
      {
        name: 'FAQ',
        url: '/faq',
      },
    ],
  },
]

export const INFO_LINKS = [
  {
    name: 'Terms',
    url: '/terms',
  },
  {
    name: 'Privacy',
    url: '/privacy',
  },
  {
    name: 'Site Map',
    url: '/sitemap',
  },
]
