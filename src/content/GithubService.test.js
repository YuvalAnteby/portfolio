import {mergeCuratedProjects} from './GithubService';
import {curatedProjects} from './projects';

test('keeps curated order and copy while enriching from GitHub', () => {
    const projects = mergeCuratedProjects([
        {id: 1, name: 'Can-I-Run-It', description: 'API copy', topics: ['featured', 'react']},
    ], 'YuvalAnteby');

    expect(projects.map((p) => p.repoName)).toEqual(curatedProjects.map((p) => p.repoName));

    const ciri = projects.find((p) => p.repoName === 'Can-I-Run-It');
    expect(ciri).toMatchObject({
        id: 1,
        displayName: 'Can I Run It?',
        topics: ['react'],
    });
    expect(ciri.description).not.toBe('API copy');
    expect(ciri.highlights.length).toBeGreaterThan(0);

    const gmail = projects.find((p) => p.repoName === 'Gmail-AdvancedSystemProgramming');
    expect(gmail.html_url).toContain('Gmail-AdvancedSystemProgramming');
});
