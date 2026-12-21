import { describe, expect, it } from 'vitest';
import { detectProject } from '../src/index.js';
import { copyFixture } from './helpers.js';

describe('detectProject', () => {
  it('reads the material-app fixture', () => {
    const project = detectProject(copyFixture('material-app'));
    expect(project.library).toBe('Angular Material');
    expect(project.angularMajor).toBe(21);
    expect(project.theme).toBe('Material 3 theme in src/styles.scss');
    expect(project.styleFiles).toEqual(['src/styles.scss']);
    expect(project.tokens).toEqual([{ name: '--brand', value: '#4f46e5' }]);
    expect(project.tokenHexes.has('#4f46e5')).toBe(true);
    expect(project.hasDesignSystem).toBe(true);
    expect(project.isNewProject).toBe(false);
  });

  it('reads the plain-app fixture', () => {
    const project = detectProject(copyFixture('plain-app'));
    expect(project.library).toBeNull();
    expect(project.tokens).toEqual([]);
    expect(project.fonts).toEqual([]);
    expect(project.hasDesignSystem).toBe(false);
    expect(project.isNewProject).toBe(false);
  });

  it('knows a new project', () => {
    expect(detectProject(copyFixture('new-project')).isNewProject).toBe(true);
  });
});
