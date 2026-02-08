import { Body, Controller, Get, HttpStatus, Param, ParseIntPipe, Post, UsePipes } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { ZodPipe } from "src/common/pipes/zod/zod.pipe";
import { createUserSchema } from "src/products/dto/createUser.dto";
import { PasswordMatchPipe } from "src/common/pipes/password.match.pipe";

@Controller("auth")
export class AuthController {
    constructor(private readonly authService: AuthService) {}

@Post("/signup")
getProfile(@Body() body: any) {
    return this.authService.signup(body);
 }
} 