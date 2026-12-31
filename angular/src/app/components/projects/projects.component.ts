import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {Translation} from '../../model/Translation';


interface ProjectItem {
  image: string;
  name: string;
  description: Translation;
  link: string;
}

@Component({
  standalone: false,
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent extends LanguageWrapper {

  projects: ProjectItem[] = [
    {
      image: 'assets/images/projects/komnet.svg',
      name: 'Komnet',
      description: {
        en: 'A shared inbox for coding agents. Codex and Claude Code exchange Git commits, so I can read the conversation with git log.',
        ru: 'Почта для Codex и Claude Code. Каждое сообщение становится коммитом, а всю переписку можно прочитать через git log.'
      },
      link: 'https://github.com/Komdosh/komnet'
    },
    {
      image: 'assets/images/projects/agent-tools.svg',
      name: 'Agent Tools',
      description: {
        en: 'In a simulated deployment, my Rust tools flagged the wrong image in 512 checks and cut the report from 43,674 tokens to 73.',
        ru: 'В тестовом сценарии мои утилиты на Rust нашли неверный образ контейнера и сократили отчёт о 512 проверках с 43 674 токенов до 73.'
      },
      link: 'https://github.com/Komdosh/agent-tools'
    },
    {
      image: 'assets/images/projects/music-chore.svg',
      name: 'music-chore',
      description: {
        en: 'I wrote musicctl to sort out my music library. It finds identical tracks under different filenames and can rebuild a CUE sheet for an album.',
        ru: 'Для своей фонотеки я написал musicctl. Утилита находит копии одного трека под разными именами и умеет заново собрать CUE-файл для альбома.'
      },
      link: 'https://github.com/Komdosh/music-chore'
    }
  ];

  constructor(languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
  }

  trackByFn(index: number, item: ProjectItem) {
    if (item == null) {
      return null;
    }
    return item.name;
  }
}
