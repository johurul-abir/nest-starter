import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Response } from 'express';
import * as jwt from 'jsonwebtoken';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private prisma: PrismaService) {}

  async use(req: any, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      return res
        .status(401)
        .json({ message: 'Unauthorized: No token provided' });
    }

    const accessToken = authHeader.split(' ')[1];

    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      const decoded: any = jwt.verify(
        accessToken,
        process.env.USER_LOGIN_SECRET,
      );

      // Validate user
      const me = await this.prisma.user.findUnique({
        where: { email: decoded.email }, // Using email from your JWT payload
        select: { id: true, email: true },
      });

      if (!me) {
        return res.status(404).json({ message: 'Auth user not found' });
      }

      // Attach user to request
      req.user = me;
      next();
    } catch (error) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
  }
}
