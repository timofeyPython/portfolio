import { Module } from "@nestjs/common";
import { RightsService } from "./rights.service";
import { RightsController } from "./rights.controller";
import { SequelizeModule } from "@nestjs/sequelize";
import { Rights } from "./rights.model";
import { Conformities } from "src/conformities/conformities.model";

@Module({
  imports: [SequelizeModule.forFeature([Rights, Conformities])],
  providers: [RightsService],
  controllers: [RightsController],
})
export class RightsModule {}
