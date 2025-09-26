import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { Conformities } from "src/conformities/conformities.model";
import { ERights } from "src/lib/types/enum";

@Injectable()
export class RightsService {
    constructor(
        @InjectModel(Conformities) 
        private readonly conformitiesModel: typeof Conformities
    ) {} 
    async getAll(id: string) {
        const rights = await this.conformitiesModel.findAll({
            where: { 
                userId: id,
                rightId: ERights.H_O_D
            }
        })
        rights

        return rights
    }
}
