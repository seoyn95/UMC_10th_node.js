CREATE TABLE `Untitled` (
	`Key`	bigint	NOT NULL,
	`Field`	varchar(10)	NULL,
	`Field2`	enum('M','F','O')	NULL,
	`Field3`	date	NULL,
	`Field4`	text	NULL,
	`Field5`	varchar(15)	NULL,
	`Field6`	bigint	NULL,
	`Field7`	datetime(6)	NULL,
	`Field8`	datetime(6)	NULL,
	`Field9`	varchar(15)	NULL,
	`Field10`	datetime(6)	NULL
);

CREATE TABLE `Untitled2` (
	`Key`	bigint	NOT NULL,
	`Field`	varchar(30)	NULL,
	`Field2`	text	NULL,
	`Field3`	float	NULL,
	`Field4`	datetime(6)	NULL,
	`Field5`	datetime(6)	NULL,
	`Field6`	VARCHAR(255)	NULL,
	`Key2`	bigint	NOT NULL,
	`Key3`	bigint	NOT NULL
);

CREATE TABLE `Untitled3` (
	`Key`	bigint	NOT NULL,
	`Key2`	bigint	NOT NULL,
	`Field`	text	NULL,
	`Field2`	float	NULL,
	`Field3`	datetime(6)	NULL,
	`Field4`	VARCHAR(255)	NULL,
	`Key3`	bigint	NOT NULL
);

CREATE TABLE `Untitled4` (
	`Key`	bigint	NOT NULL,
	`Field`	int	NULL,
	`Field2`	text	NULL,
	`Field5`	datetime(6)	NULL,
	`Field3`	datetime(6)	NULL,
	`Key2`	bigint	NOT NULL
);

CREATE TABLE `Untitled5` (
	`Key`	bigint	NOT NULL,
	`Field`	varchar(20)	NULL,
	`Field2`	datetime(6)	NULL,
	`Field3`	datetime(6)	NULL
);

CREATE TABLE `Untitled6` (
	`Key`	bigint	NOT NULL,
	`Key2`	bigint	NOT NULL,
	`Key3`	bigint	NOT NULL,
	`Field`	datetime(6)	NULL,
	`Field2`	datetime(6)	NULL
);

CREATE TABLE `Untitled8` (
	`Key`	bigint	NOT NULL,
	`Key2`	bigint	NOT NULL,
	`Key3`	bigint	NOT NULL,
	`Field`	enum('진행중','완료')	NULL,
	`Field2`	int	NULL,
	`Field3`	tinyint	NULL,
	`Field4`	date	NULL,
	`Field5`	datetime(6)	NULL,
	`Field6`	datetime(6)	NULL
);

CREATE TABLE `Untitled7` (
	`Key`	bigint	NOT NULL,
	`Field`	verchar(20)	NULL
);

ALTER TABLE `Untitled` ADD CONSTRAINT `PK_UNTITLED` PRIMARY KEY (
	`Key`
);

ALTER TABLE `Untitled2` ADD CONSTRAINT `PK_UNTITLED2` PRIMARY KEY (
	`Key`
);

ALTER TABLE `Untitled3` ADD CONSTRAINT `PK_UNTITLED3` PRIMARY KEY (
	`Key`,
	`Key2`
);

ALTER TABLE `Untitled4` ADD CONSTRAINT `PK_UNTITLED4` PRIMARY KEY (
	`Key`
);

ALTER TABLE `Untitled5` ADD CONSTRAINT `PK_UNTITLED5` PRIMARY KEY (
	`Key`
);

ALTER TABLE `Untitled6` ADD CONSTRAINT `PK_UNTITLED6` PRIMARY KEY (
	`Key`,
	`Key2`,
	`Key3`
);

ALTER TABLE `Untitled8` ADD CONSTRAINT `PK_UNTITLED8` PRIMARY KEY (
	`Key`,
	`Key2`,
	`Key3`
);

ALTER TABLE `Untitled7` ADD CONSTRAINT `PK_UNTITLED7` PRIMARY KEY (
	`Key`
);

ALTER TABLE `Untitled3` ADD CONSTRAINT `FK_Untitled_TO_Untitled3_1` FOREIGN KEY (
	`Key2`
)
REFERENCES `Untitled` (
	`Key`
);

ALTER TABLE `Untitled6` ADD CONSTRAINT `FK_Untitled_TO_Untitled6_1` FOREIGN KEY (
	`Key2`
)
REFERENCES `Untitled` (
	`Key`
);

ALTER TABLE `Untitled6` ADD CONSTRAINT `FK_Untitled5_TO_Untitled6_1` FOREIGN KEY (
	`Key3`
)
REFERENCES `Untitled5` (
	`Key`
);

ALTER TABLE `Untitled8` ADD CONSTRAINT `FK_Untitled_TO_Untitled8_1` FOREIGN KEY (
	`Key2`
)
REFERENCES `Untitled` (
	`Key`
);

ALTER TABLE `Untitled8` ADD CONSTRAINT `FK_Untitled4_TO_Untitled8_1` FOREIGN KEY (
	`Key3`
)
REFERENCES `Untitled4` (
	`Key`
);

