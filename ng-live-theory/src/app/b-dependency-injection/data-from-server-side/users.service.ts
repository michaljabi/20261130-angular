import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserDto } from './user-dto';
import { Observable } from 'rxjs';

export const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users';

@Service()
export class UsersService {
  private readonly BASE_URL = USERS_API_URL;
  private readonly httpClient = inject(HttpClient);

  getUsers() {
    return this.httpClient.get<UserDto[]>(this.BASE_URL);
  }

  addUser(userDto: Omit<UserDto, 'id'>): Observable<UserDto> {
    return this.httpClient.post<UserDto>(this.BASE_URL, userDto);
  }
}
