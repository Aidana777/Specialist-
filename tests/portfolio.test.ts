import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { PORTFOLIO_CONTENT } from '../src/data/portfolioData.ts';
import { getApiReelAudioUrl, getStaticReelAudioUrl } from '../src/utils/reelAudio.ts';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');

function resolveLocalAssetPath(assetUrl: string): string | null {
  if (assetUrl.startsWith('/assets/')) {
    return path.join(ROOT_DIR, 'public', assetUrl);
  }
  if (assetUrl.startsWith('/src/assets/')) {
    return path.join(ROOT_DIR, assetUrl.slice(1));
  }
  return null;
}

test('RU and EN portfolio locales share identical project IDs and valid live links', () => {
  const ruProjects = PORTFOLIO_CONTENT.ru.portfolio.projects;
  const enProjects = PORTFOLIO_CONTENT.en.portfolio.projects;

  assert.equal(ruProjects.length, 5);
  assert.equal(enProjects.length, 5);

  assert.deepEqual(
    ruProjects.map((p) => p.id),
    enProjects.map((p) => p.id),
  );

  for (const lang of ['ru', 'en'] as const) {
    const locale = PORTFOLIO_CONTENT[lang];
    assert.ok(locale.hero.pillars.length === 2);
    assert.ok(locale.hero.primaryCta.length > 0);
    assert.ok(locale.moreAbout.resumeDownloadLabel.length > 0);

    for (const project of locale.portfolio.projects) {
      assert.ok(project.role.trim().length > 0, `${lang}:${project.id} missing role`);
      assert.ok(project.problem.trim().length > 0, `${lang}:${project.id} missing problem`);
      assert.ok(
        project.architecture.trim().length > 0,
        `${lang}:${project.id} missing architecture`,
      );
      assert.ok(
        project.contribution.trim().length > 0,
        `${lang}:${project.id} missing contribution`,
      );
      assert.ok(
        project.constraints.trim().length > 0,
        `${lang}:${project.id} missing constraints`,
      );
      assert.ok(
        project.verifiableOutcome.trim().length > 0,
        `${lang}:${project.id} missing verifiableOutcome`,
      );
      assert.ok(project.tools.length > 0, `${lang}:${project.id} missing tools`);

      if (project.demoUrl) {
        assert.match(project.demoUrl, /^https:\/\//);
      }

      const coverPath = resolveLocalAssetPath(project.imageSrc);
      assert.ok(coverPath, `Expected local asset path for ${project.imageSrc}`);
      assert.ok(
        fs.existsSync(coverPath),
        `Missing cover image on disk: ${coverPath}`,
      );

      if (project.videoScenes) {
        assert.ok(project.videoScenes.length >= 6);
        for (const scene of project.videoScenes) {
          const scenePath = resolveLocalAssetPath(scene);
          assert.ok(scenePath && fs.existsSync(scenePath), `Missing scene asset: ${scene}`);
        }
      }
    }
  }
});

test('All training topic project links resolve to existing project IDs', () => {
  for (const lang of ['ru', 'en'] as const) {
    const ids = new Set(PORTFOLIO_CONTENT[lang].portfolio.projects.map((p) => p.id));
    for (const topic of PORTFOLIO_CONTENT[lang].training.topics) {
      if (topic.linkedProjectId) {
        assert.ok(
          ids.has(topic.linkedProjectId),
          `${lang} topic ${topic.index} links unknown project ${topic.linkedProjectId}`,
        );
      }
    }
  }
});

test('Static audio files and resume PDF exist on disk and URL builders are valid', () => {
  assert.equal(getStaticReelAudioUrl('ru'), '/audio/showreel-ru.wav');
  assert.equal(getStaticReelAudioUrl('en'), '/audio/showreel-en.wav');
  assert.equal(getApiReelAudioUrl('ru'), '/api/voiceover?lang=ru&mode=reel');
  assert.equal(getApiReelAudioUrl('en'), '/api/voiceover?lang=en&mode=reel');

  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'public/audio/showreel-ru.wav')));
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'public/audio/showreel-en.wav')));
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'public/resume-ru.pdf')));
});

test('No VITE_GEMINI secret exposure or CustomCursor exists in client source', () => {
  const srcDir = path.join(ROOT_DIR, 'src');
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    });

  assert.equal(
    fs.existsSync(path.join(srcDir, 'components', 'CustomCursor.tsx')),
    false,
    'CustomCursor component must be completely excluded',
  );

  const codeFiles = walk(srcDir).filter((f) => /\.(ts|tsx)$/.test(f));
  for (const file of codeFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(
      content.includes('VITE_GEMINI'),
      false,
      `Found VITE_GEMINI in client file ${file}`,
    );
    assert.equal(
      content.includes('CustomCursor'),
      false,
      `Found CustomCursor reference in client file ${file}`,
    );
  }
});

test('Bilingual SEO metadata, sitemap.xml, and 404 content comply with TZ 5.1', () => {
  const sitemapPath = path.join(ROOT_DIR, 'public', 'sitemap.xml');
  assert.ok(fs.existsSync(sitemapPath), 'public/sitemap.xml must exist');
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  assert.ok(sitemapXml.includes('<loc>/ru</loc>'));
  assert.ok(sitemapXml.includes('<loc>/en</loc>'));
  assert.ok(sitemapXml.includes('hreflang="ru"'));
  assert.ok(sitemapXml.includes('hreflang="en"'));

  const indexHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('rel="canonical"'));
  assert.ok(indexHtml.includes('hreflang="ru"'));
  assert.ok(indexHtml.includes('hreflang="en"'));
  assert.ok(indexHtml.includes('property="og:image"'));

  for (const lang of ['ru', 'en'] as const) {
    const locale = PORTFOLIO_CONTENT[lang];
    assert.equal(locale.notFound.code, '404');
    assert.ok(locale.notFound.ruLinkLabel.length > 0);
    assert.ok(locale.notFound.enLinkLabel.length > 0);
    assert.ok(locale.hero.promptText.length > 0);
    assert.ok(locale.hero.skipLabel.length > 0);
    assert.ok(locale.about.statement.trim().length > 0);
    assert.ok(locale.portfolio.closePlanetLabel.length > 0);
    assert.ok(locale.portfolio.orbitHintLabel.length > 0);
    assert.equal(locale.directions.items.length, 4);
    assert.equal(locale.process.steps.length, 4);
    assert.ok(locale.training.subtitle.includes('Cheksiz AI 2026'));
    assert.equal(locale.training.topics.length, 5);
    assert.ok(locale.contacts.finaleWord.trim().length > 0);
    assert.ok(locale.contacts.telegramCta.length > 0);

    for (const p of locale.portfolio.projects) {
      assert.ok(p.brief.task.length > 0);
      assert.ok(p.brief.tool.length > 0);
      assert.ok(p.brief.result.length > 0);
      assert.ok(p.processNote.trim().length > 0);
    }

    const serialized = JSON.stringify(locale);
    assert.equal(/cheksyz/i.test(serialized), false, `Found Cheksyz typo in ${lang}`);
    assert.equal(
      /fusion brain[^"]*(анализа данных|data analysis)/i.test(serialized),
      false,
      `Found outdated Fusion Brain description in ${lang}`,
    );
  }
});

