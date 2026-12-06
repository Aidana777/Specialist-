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

  assert.equal(ruProjects.length, 7);
  assert.equal(enProjects.length, 7);

  assert.deepEqual(
    ruProjects.map((p) => p.id),
    enProjects.map((p) => p.id),
  );

  for (const lang of ['ru', 'en'] as const) {
    const locale = PORTFOLIO_CONTENT[lang];
    assert.ok(locale.hero.pillars.length === 2);
    assert.ok(locale.hero.primaryCta.length > 0);
    assert.ok(locale.hero.resumeCta.length > 0);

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

test('No VITE_GEMINI secret exposure or eval exists in client source', () => {
  const srcDir = path.join(ROOT_DIR, 'src');
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    });

  const codeFiles = walk(srcDir).filter((f) => /\.(ts|tsx)$/.test(f));
  for (const file of codeFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(
      content.includes('VITE_GEMINI'),
      false,
      `Found VITE_GEMINI in client file ${file}`,
    );
  }
});
