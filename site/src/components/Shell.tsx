import type { Lang } from '../lib/content'
import * as en from '../generated/templates/en/app-shell'
import * as zh from '../generated/templates/zh/app-shell'
import { ShellPage } from './demos'

export default function Shell({ lang }: { lang: Lang }) {
  return <ShellPage T={lang === 'zh' ? zh : en} lang={lang} />
}
