import { mssqlTable, customType, int, varbinary, unique, primaryKey } from "drizzle-orm/mssql-core"
import { sql } from "drizzle-orm"


export const sysdiagrams = mssqlTable("sysdiagrams", {
	name: customType({ dataType: () => 'sysname' })().default(sql`null`).notNull(),
	principalId: int("principal_id").notNull(),
	diagramId: int("diagram_id").identity({ seed: 1 ,increment: 1 }),
	version: int(),
	definition: varbinary({ length: 'max' }),
}, (table) => [
	primaryKey({ columns: [table.diagramId], name: "PK__sysdiagr__C2B05B611E1F1AD3"}),
	unique("UK_principal_name").on(table.principalId, table.name)
]);
