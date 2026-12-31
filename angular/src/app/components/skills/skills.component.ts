import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {Translation} from '../../model/Translation';

interface Skill {
  name: Translation;
  tools: string;
}

@Component({
  standalone: false,
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent extends LanguageWrapper {

  sectionName: Translation = {en: 'Skills', ru: 'Навыки'};

  skills: Skill[] = [
    {
      name: {en: 'Backend', ru: 'Бэкенд'},
      tools: 'Spring Boot, WebFlux, Kotlin Coroutines, Ktor, jOOQ'
    },
    {
      name: {en: 'Databases', ru: 'Базы данных'},
      tools: 'PostgreSQL, PostGIS, Redis, Valkey, Liquibase'
    },
    {
      name: {en: 'APIs and messaging', ru: 'API и обмен сообщениями'},
      tools: 'REST, GraphQL, WebSockets, Kafka, Redpanda, Avro'
    },
    {
      name: {en: 'Infrastructure', ru: 'Инфраструктура'},
      tools: 'Docker, Kubernetes, Terraform, AWS, Argo CD, GitLab CI'
    },
    {
      name: {en: 'Testing and monitoring', ru: 'Тестирование и мониторинг'},
      tools: 'Testcontainers, Gatling, Prometheus, Grafana, OpenTelemetry'
    },
    {
      name: {en: 'Web and mobile apps', ru: 'Веб и мобильные приложения'},
      tools: 'Angular, React, RxJS, Android SDK, Jetpack, Retrofit'
    }
  ];

  constructor(languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
  }

  trackByFn(index: number, item: Skill) {
    if (item == null) {
      return null;
    }
    return item.name;
  }
}

