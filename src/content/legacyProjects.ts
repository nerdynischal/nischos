import type { Project, ProjectCaseStudy } from './types'
import { legacyProjectSummaries } from './legacyProjectSummaries'
import { autoGmail } from './caseStudies/auto-gmail'
import { ravageous } from './caseStudies/ravageous'
import { freeguides } from './caseStudies/freeguides'
import { formGpt } from './caseStudies/form-gpt'
import { donorHub } from './caseStudies/donor-hub'
import { alicePuzzle } from './caseStudies/alice-puzzle'
import { vocalEmail } from './caseStudies/vocal-email'
import { seogaeilge } from './caseStudies/seogaeilge'

const caseStudies: Record<string, ProjectCaseStudy> = {
  'auto-gmail': autoGmail,
  ravageous,
  freeguides,
  'form-gpt': formGpt,
  'donor-hub': donorHub,
  'alice-puzzle': alicePuzzle,
  'vocal-email': vocalEmail,
  seogaeilge,
}

export const legacyProjects: Project[] = legacyProjectSummaries.map((project) => ({
  ...project,
  caseStudy: caseStudies[project.id],
}))
