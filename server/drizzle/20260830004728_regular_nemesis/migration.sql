-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE [sysdiagrams] (
	[name] sysname NOT NULL,
	[principal_id] int NOT NULL,
	[diagram_id] int IDENTITY(1, 1),
	[version] int,
	[definition] varbinary(max),
	CONSTRAINT [PK__sysdiagr__C2B05B611E1F1AD3] PRIMARY KEY([diagram_id]),
	CONSTRAINT [UK_principal_name] UNIQUE([principal_id],[name])
);

*/