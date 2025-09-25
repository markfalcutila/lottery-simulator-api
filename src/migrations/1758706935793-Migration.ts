import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758706935793 implements MigrationInterface {
    name = 'Migration1758706935793'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`bets\` DROP COLUMN \`gameId\``);
        await queryRunner.query(`ALTER TABLE \`bets\` ADD \`gameId\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`draw_results\` DROP COLUMN \`gameId\``);
        await queryRunner.query(`ALTER TABLE \`draw_results\` ADD \`gameId\` int NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`draw_results\` DROP COLUMN \`gameId\``);
        await queryRunner.query(`ALTER TABLE \`draw_results\` ADD \`gameId\` decimal NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`bets\` DROP COLUMN \`gameId\``);
        await queryRunner.query(`ALTER TABLE \`bets\` ADD \`gameId\` decimal NOT NULL`);
    }

}
