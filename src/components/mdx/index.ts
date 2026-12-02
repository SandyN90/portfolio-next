import type { ComponentProps } from 'react';
import type { MDXRemote } from 'next-mdx-remote/rsc';
import { CodeBlock } from './CodeBlock';

export type MdxComponentMap = NonNullable<
  ComponentProps<typeof MDXRemote>['components']
>;

export const mdxComponents: MdxComponentMap = {
  pre: CodeBlock,
};

export { CodeBlock };
