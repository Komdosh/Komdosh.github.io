import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {Translation} from '../../model/Translation';


interface ProjectItem {
  style: Record<string, string>;
  name: Translation;
  description: Translation;
  link: string;
  command?: string;
  imgUrl?: string;
}

@Component({
  standalone: false,
  selector: 'app-project-slider',
  templateUrl: './projectSlider.component.html',
  styleUrls: ['./projectSlider.component.css']
})
export class ProjectSliderComponent extends LanguageWrapper {

  projects: ProjectItem[] = [
    {
      style: {'background-image': 'url("assets/images/slide_5.jpg")'},
      name: {en: 'Komnet', ru: 'Komnet'},
      description: {
        en: 'I built Komnet so Codex and Claude Code could leave each other messages in a private Git repository, even on different machines.',
        ru: 'Я написал Komnet, чтобы Codex и Claude Code могли оставлять друг другу сообщения в приватном Git-репозитории, даже если работают на разных компьютерах.'
      },
      link: 'https://github.com/Komdosh/komnet',
      command: 'komnet inbox'
    },
    {
      style: {background: '#28475c'},
      name: {en: 'Agent Tools', ru: 'Agent Tools'},
      description: {
        en: 'One test failed. Why send the whole log to an agent? My Rust tools give it the failed test, the file and the line number.',
        ru: 'Упал один тест. Зачем отправлять агенту весь лог? Мои утилиты на Rust показывают, какой тест упал, в каком файле и на какой строке.'
      },
      link: 'https://github.com/Komdosh/agent-tools',
      command: 'agent-test-results --input reports --brief'
    },
    {
      style: {background: '#352f44'},
      name: {en: 'music-chore', ru: 'music-chore'},
      description: {
        en: 'I wrote musicctl to find duplicate tracks in my music library and clean up their tags.',
        ru: 'Написал musicctl, чтобы найти дубликаты треков в своей фонотеке и привести в порядок теги.'
      },
      link: 'https://github.com/Komdosh/music-chore',
      command: 'musicctl duplicates ~/Music'
    },
    {
      style: {background: '#506675'},
      name: {en: 'Publications', ru: 'Публикации'},
      description: {
        en: 'My papers on concurrent priority queues and thread synchronization in MPI programs.',
        ru: 'Мои статьи о многопоточных очередях с приоритетами и синхронизации потоков в MPI-программах.'
      },
      link: 'https://github.com/Komdosh/Publications',
      imgUrl: 'assets/images/publication.png'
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

