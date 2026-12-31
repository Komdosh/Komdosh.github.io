import {Injectable} from '@angular/core';
import {LinksToConnect} from '../model/LinksToConnect';

@Injectable()
export class InfoService {

  email = 'ave.tabakov@gmail.com';
  phone = '+7-911-113-60-09';
  nickname = 'Komdosh';

  linksToConnect: Array<LinksToConnect> = [
    {
      link: 'https://vk.com/komdosh',
      name: 'VK'
    },
    {
      link: 'https://www.facebook.com/komdosh',
      name: 'Facebook'
    },
    {
      link: 'https://www.linkedin.com/in/andreytabakov/',
      name: 'LinkedIn'
    },
    {
      link: 'https://github.com/Komdosh',
      name: 'GitHub'
    },
    {
      link: 'https://ru.stackoverflow.com/users/184435/komdosh',
      name: 'Stack Overflow'
    },
    {
      link: 'https://t.me/Komdosh',
      name: 'Telegram'
    },
  ];

  public getEmail() {
    return this.email;
  }

  public getPhone() {
    return this.phone;
  }

  public getLinksToConnect() {
    return this.linksToConnect;
  }

  public getNickname() {
    return this.nickname;
  }
}
