import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {Translation} from '../../model/Translation';


interface ProjectItem {
  style: Record<string, string>;
  name: string;
  description: Translation;
  link: string;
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
      style: {'background-image': 'linear-gradient(#10223799, #10223799), url("assets/images/slide_5.jpg")'},
      name: 'Komnet',
      description: {
        en: 'Codex can leave a question on my laptop and Claude Code can answer hours later on another machine. Each message is a Git commit. I can read the whole conversation with git log.',
        ru: 'Codex и Claude Code могут работать на разных компьютерах и обмениваться сообщениями через приватный репозиторий. Каждое сообщение попадает в отдельный коммит. Всю переписку можно прочитать через git log.'
      },
      link: 'https://github.com/Komdosh/komnet'
    },
    {
      style: {background: '#28475c'},
      name: 'Agent Tools',
      description: {
        en: 'In a simulated deployment, my tool checked 512 results and flagged the wrong container image. Sending the summary to the agent took 73 tokens instead of 43,674.',
        ru: 'В тестовом сценарии моя утилита проверила 512 результатов и нашла ошибку в версии образа контейнера. На обмен данными с агентом ушло 73 токена вместо 43 674.'
      },
      link: 'https://github.com/Komdosh/agent-tools'
    },
    {
      style: {background: '#352f44'},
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

