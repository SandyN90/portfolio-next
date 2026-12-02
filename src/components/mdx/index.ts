import type { MDXComponents } from 'mdx/types';
import { ArchitectureZoom } from './ArchitectureZoom';
import { Callout } from './Callout';
import { CodeBlock } from './CodeBlock';
import { CodeTabs } from './CodeTabs';
import { MetricCard, MetricGrid } from './MetricCard';

export type MdxComponentMap = MDXComponents;

export const mdxComponents: MdxComponentMap = {
  pre: CodeBlock,
  Callout,
  MetricCard,
  MetricGrid,
  CodeTabs,
  ArchitectureZoom,
};

export {
  ArchitectureZoom,
  Callout,
  CodeBlock,
  CodeTabs,
  MetricCard,
  MetricGrid,
};
