// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

import mdx from '@astrojs/mdx';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://getstudynova.online',
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'never',
  build: {
    format: 'file'
  },
  redirects: {
    '/sitemap.xml': '/sitemap-index.xml',
    '/blog/5-fatal-study-schedule-mistakes-every-international-students-makes': '/blog/study-schedule',
    '/blog/5-fatal-study-schedule-mistakes-every-law-students-makes': '/blog/study-schedule',
    '/blog/5-fatal-study-schedule-mistakes-every-teachers-makes': '/blog/study-schedule',
    '/blog/7-study-schedule-secrets-nobody-tells-you': '/blog/study-schedule',
    '/blog/a-step-by-step-study-schedule-plan-for-developers': '/blog/study-schedule',
    '/blog/can-you-do-study-schedule-during-exams': '/blog/study-schedule',
    '/blog/can-you-do-study-schedule-in-a-rush': '/blog/study-schedule',
    '/blog/can-you-do-study-schedule-on-a-tight-budget': '/blog/study-schedule',
    '/blog/can-you-do-study-schedule-without-motivation': '/blog/study-schedule',
    '/blog/can-you-do-study-schedule-working-from-home': '/blog/study-schedule',
    '/blog/how-i-approached-study-schedule-and-won': '/blog/study-schedule',
    '/blog/how-night-owls-can-hack-study-schedule': '/blog/study-schedule',
    '/blog/how-to-master-study-schedule-as-a-experts': '/blog/study-schedule',
    '/blog/how-to-master-study-schedule-as-a-high-schoolers': '/blog/study-schedule',
    '/blog/how-to-master-study-schedule-as-a-introverts': '/blog/study-schedule',
    '/blog/how-to-master-study-schedule-as-a-medical-students': '/blog/study-schedule',
    '/blog/is-study-schedule-worth-it-for-adhd-individuals': '/blog/study-schedule',
    '/blog/is-study-schedule-worth-it-for-couples': '/blog/study-schedule',
    '/blog/is-study-schedule-worth-it-for-early-birds': '/blog/study-schedule',
    '/blog/is-study-schedule-worth-it-for-women': '/blog/study-schedule',
    '/blog/stop-doing-study-schedule-like-this': '/blog/study-schedule',
    '/blog/study-schedule-for-beginners-a-realistic-routine': '/blog/study-schedule',
    '/blog/study-schedule-for-budget-shoppers-a-realistic-routine': '/blog/study-schedule',
    '/blog/study-schedule-hacks-for-when-you-are-for-free': '/blog/study-schedule',
    '/blog/study-schedule-hacks-for-when-you-are-while-traveling': '/blog/study-schedule',
    '/blog/study-schedule-vs-the-alternatives-which-is-better': '/blog/study-schedule',
    '/blog/surviving-study-schedule-after-a-failure': '/blog/study-schedule',
    '/blog/surviving-study-schedule-during-inflation': '/blog/study-schedule',
    '/blog/surviving-study-schedule-in-30-days': '/blog/study-schedule',
    '/blog/surviving-study-schedule-in-7-days': '/blog/study-schedule',
    '/blog/surviving-study-schedule-under-50': '/blog/study-schedule',
    '/blog/surviving-study-schedule-when-burnt-out': '/blog/study-schedule',
    '/blog/the-lazy-parents-s-guide-to-study-schedule': '/blog/study-schedule',
    '/blog/the-lazy-procrastinators-s-guide-to-study-schedule': '/blog/study-schedule',
    '/blog/the-lazy-remote-workers-s-guide-to-study-schedule': '/blog/study-schedule',
    '/blog/the-lazy-working-professionals-s-guide-to-study-schedule': '/blog/study-schedule',
    '/blog/the-only-study-schedule-strategy-you-need-as-a-broke-college-student': '/blog/study-schedule',
    '/blog/the-only-study-schedule-strategy-you-need-during-the-holidays': '/blog/study-schedule',
    '/blog/the-only-study-schedule-strategy-you-need-last-minute': '/blog/study-schedule',
    '/blog/the-only-study-schedule-strategy-you-need-on-weekends': '/blog/study-schedule',
    '/blog/the-only-study-schedule-strategy-you-need-overnight': '/blog/study-schedule',
    '/blog/the-science-behind-effective-study-schedule': '/blog/study-schedule',
    '/blog/the-ultimate-guide-to-study-schedule-for-adult-learners': '/blog/study-schedule',
    '/blog/the-ultimate-guide-to-study-schedule-for-entrepreneurs': '/blog/study-schedule',
    '/blog/the-ultimate-guide-to-study-schedule-for-freelancers': '/blog/study-schedule',
    '/blog/the-ultimate-guide-to-study-schedule-for-men': '/blog/study-schedule',
    '/blog/the-ultimate-guide-to-study-schedule-for-perfectionists': '/blog/study-schedule',
    '/blog/why-your-study-schedule-strategy-is-failing': '/blog/study-schedule',
    '/blog/how-to-create-a-study-schedule-that-actually-works-and-prevents-burnout': '/blog/study-schedule',
    '/blog/the-math-behind-a-4-0-how-to-reverse-engineer-your-semester-gpa': '/blog/gpa-hacking',
    '/blog/active-recall-the-most-effective-study-technique-supported-by-science': '/blog/active-recall',
    '/blog/spaced-repetition-the-secret-to-memorizing-anything-permanently': '/blog/spaced-repetition',
    '/blog/the-ultimate-guide-to-the-pomodoro-technique-for-college-students': '/blog/pomodoro-technique',
    '/blog/the-cornell-notes-method-take-notes-that-actually-help-you-study': '/blog/note-taking-methods',
    '/blog/the-ultimate-7-day-exam-revision-system': '/blog/exam-revision-system',
    '/blog/how-to-stop-procrastinating-the-5-minute-rule': '/blog/overcoming-procrastination',
    '/blog/how-to-prevent-academic-burnout-without-dropping-your-gpa': '/blog/burnout-prevention',
    '/blog/the-perfect-morning-routine-for-college-students': '/blog/morning-routine'
  },
  integrations: [react(), mdx(), sitemap()],

  vite: {
    plugins: [tailwindcss()]
  }
});