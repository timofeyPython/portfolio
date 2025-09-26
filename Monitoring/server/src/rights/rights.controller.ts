import { Controller, Get, HttpCode, HttpStatus, Req, UseGuards } from "@nestjs/common";
import { RightsService } from "./rights.service";
import { AuthGuard } from "src/auth/auth.guard";
import { IReqUser } from "src/lib/types/interfaces";

@Controller("rights")
@UseGuards(AuthGuard)
export class RightsController {
    constructor(private rightsServie: RightsService) {}

    @HttpCode(HttpStatus.OK)
    @Get()
    async getOne(@Req() request: Request & {user: IReqUser}) {
        return this.rightsServie.getAll(request.user.id)
    }
}
