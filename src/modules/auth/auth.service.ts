import { Injectable } from '@nestjs/common';
import { Register } from './dto/register.dto';
import { Login } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UserExistsException } from '../../exceptions/user-exists.exception';
import { InvalidCredentialsException } from '../../exceptions/invalid-credentials.exception';
import { User } from './types/user.type';


const USERS: User[] = []

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService) {}

  async register(dto: Register) {
    const exists = USERS.find(user => user.email === dto.email);

    if (exists) throw new UserExistsException();

    const hashed = await bcrypt.hash(dto.password, 10);

    const user = { id: Date.now(), email: dto.email, password: hashed };
    USERS.push(user);

    return { message: 'User created' };
  }

  async login(dto: Login) {
    const user = USERS.find(u => u.email === dto.email);

    if (!user) throw new InvalidCredentialsException();

    const ok = await bcrypt.compare(dto.password, user.password);
    if (!ok) throw new InvalidCredentialsException();

    const token = await this.jwt.signAsync({ id: user.id, email: user.email });

    return { access_token: token };
  }
}
