-- CreateEnum
CREATE TYPE "directiveRole" AS ENUM ('VICEPRESIDENTE', 'SECRETARIO', 'PRO_SECRETARIO', 'VOCAL_1', 'VOCAL_2', 'VOCAL_3', 'VOCAL_4');

-- CreateEnum
CREATE TYPE "roleType" AS ENUM ('AUTOR', 'COAUTOR');

-- CreateEnum
CREATE TYPE "auditAction" AS ENUM ('INSERT', 'UPDATE', 'DELETE');

-- CreateTable
CREATE TABLE "chapter" (
    "chapter_id" SERIAL NOT NULL,
    "chapter_name" TEXT NOT NULL,

    CONSTRAINT "chapter_pkey" PRIMARY KEY ("chapter_id")
);

-- CreateTable
CREATE TABLE "userType" (
    "user_type_id" SERIAL NOT NULL,
    "type_name" TEXT NOT NULL,

    CONSTRAINT "userType_pkey" PRIMARY KEY ("user_type_id")
);

-- CreateTable
CREATE TABLE "user" (
    "user_id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "cip" TEXT,
    "phone" TEXT,
    "password" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "date_registered" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "country" TEXT NOT NULL,
    "orcid" TEXT,
    "chapter_id" INTEGER,
    "user_type_id" INTEGER,

    CONSTRAINT "user_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "rol" (
    "rol_id" SERIAL NOT NULL,
    "rol_type" TEXT NOT NULL,

    CONSTRAINT "rol_pkey" PRIMARY KEY ("rol_id")
);

-- CreateTable
CREATE TABLE "userRol" (
    "user_id" INTEGER NOT NULL,
    "rol_id" INTEGER NOT NULL,

    CONSTRAINT "userRol_pkey" PRIMARY KEY ("user_id","rol_id")
);

-- CreateTable
CREATE TABLE "committeeType" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "committeeType_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "committeeMember" (
    "user_id" INTEGER NOT NULL,
    "committee_type_id" INTEGER NOT NULL,
    "role_name" TEXT,

    CONSTRAINT "committeeMember_pkey" PRIMARY KEY ("user_id","committee_type_id")
);

-- CreateTable
CREATE TABLE "chapterDirective" (
    "user_id" INTEGER NOT NULL,
    "chapter_id" INTEGER NOT NULL,
    "directive_role" "directiveRole" NOT NULL,

    CONSTRAINT "chapterDirective_pkey" PRIMARY KEY ("user_id","chapter_id","directive_role")
);

-- CreateTable
CREATE TABLE "language" (
    "lang_id" SERIAL NOT NULL,
    "lang_type" TEXT NOT NULL,

    CONSTRAINT "language_pkey" PRIMARY KEY ("lang_id")
);

-- CreateTable
CREATE TABLE "section" (
    "sec_id" SERIAL NOT NULL,
    "sec_name" TEXT NOT NULL,

    CONSTRAINT "section_pkey" PRIMARY KEY ("sec_id")
);

-- CreateTable
CREATE TABLE "publication" (
    "pub_id" SERIAL NOT NULL,
    "pub_title" TEXT NOT NULL,
    "pub_subtitle" TEXT,
    "pub_summary" TEXT,
    "pub_abstract" TEXT,
    "pub_keywords" TEXT,
    "pub_date_send" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "pub_date_post" TIMESTAMP(3),
    "pub_comment" TEXT,
    "pub_doi" TEXT,
    "sec_id" INTEGER,
    "language_lang_id" INTEGER NOT NULL,

    CONSTRAINT "publication_pkey" PRIMARY KEY ("pub_id")
);

-- CreateTable
CREATE TABLE "file" (
    "file_id" SERIAL NOT NULL,
    "pub_id" INTEGER,
    "file_origin_name" TEXT,
    "file_route" TEXT,
    "file_type" TEXT,
    "file_is_final_post" BOOLEAN NOT NULL DEFAULT false,
    "file_date_send" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "file_pkey" PRIMARY KEY ("file_id")
);

-- CreateTable
CREATE TABLE "finalJournalIssue" (
    "issue_id" SERIAL NOT NULL,
    "journal_id" INTEGER,
    "issue_title" TEXT NOT NULL,
    "issue_volume" TEXT,
    "issue_number" TEXT,
    "issue_logo_url" TEXT,
    "issue_file_url" TEXT,
    "issue_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "finalJournalIssue_pkey" PRIMARY KEY ("issue_id")
);

-- CreateTable
CREATE TABLE "issueArticle" (
    "issue_id" INTEGER NOT NULL,
    "pub_id" INTEGER NOT NULL,
    "page_start" INTEGER NOT NULL,
    "page_end" INTEGER NOT NULL,

    CONSTRAINT "issueArticle_pkey" PRIMARY KEY ("issue_id","pub_id")
);

-- CreateTable
CREATE TABLE "publicationCollaborator" (
    "pub_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "role" "roleType" NOT NULL,

    CONSTRAINT "publicationCollaborator_pkey" PRIMARY KEY ("pub_id","user_id")
);

-- CreateTable
CREATE TABLE "reviewerType" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "reviewerType_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "review" (
    "rev_id" SERIAL NOT NULL,
    "pub_id" INTEGER,
    "user_id" INTEGER,
    "reviewer_type_id" INTEGER,
    "review_comment" TEXT,
    "review_calification" INTEGER,
    "rev_date_review" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "review_pkey" PRIMARY KEY ("rev_id")
);

-- CreateTable
CREATE TABLE "publicationState" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "publicationState_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "statePublication" (
    "sp_id" SERIAL NOT NULL,
    "pub_id" INTEGER NOT NULL,
    "state_id" INTEGER NOT NULL,
    "sp_observaciones" TEXT,
    "sp_date_state" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "statePublication_pkey" PRIMARY KEY ("sp_id")
);

-- CreateTable
CREATE TABLE "auditLog" (
    "audit_id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "table_name" TEXT NOT NULL,
    "action_type" "auditAction" NOT NULL,
    "record_id" INTEGER,
    "description" TEXT,
    "old_data" JSONB,
    "new_data" JSONB,
    "action_timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "auditLog_pkey" PRIMARY KEY ("audit_id")
);

-- CreateTable
CREATE TABLE "journal" (
    "journal_id" SERIAL NOT NULL,
    "journal_name" TEXT NOT NULL,
    "journal_issn" TEXT,
    "journal_description" TEXT,
    "journal_logo_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "journal_pkey" PRIMARY KEY ("journal_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "chapter_chapter_name_key" ON "chapter"("chapter_name");

-- CreateIndex
CREATE UNIQUE INDEX "userType_type_name_key" ON "userType"("type_name");

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "user_cip_key" ON "user"("cip");

-- CreateIndex
CREATE UNIQUE INDEX "rol_rol_type_key" ON "rol"("rol_type");

-- CreateIndex
CREATE UNIQUE INDEX "committeeType_name_key" ON "committeeType"("name");

-- CreateIndex
CREATE UNIQUE INDEX "section_sec_name_key" ON "section"("sec_name");

-- CreateIndex
CREATE UNIQUE INDEX "reviewerType_name_key" ON "reviewerType"("name");

-- CreateIndex
CREATE UNIQUE INDEX "publicationState_name_key" ON "publicationState"("name");

-- CreateIndex
CREATE UNIQUE INDEX "journal_journal_name_key" ON "journal"("journal_name");

-- AddForeignKey
ALTER TABLE "user" ADD CONSTRAINT "user_chapter_id_fkey" FOREIGN KEY ("chapter_id") REFERENCES "chapter"("chapter_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user" ADD CONSTRAINT "user_user_type_id_fkey" FOREIGN KEY ("user_type_id") REFERENCES "userType"("user_type_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "userRol" ADD CONSTRAINT "userRol_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "userRol" ADD CONSTRAINT "userRol_rol_id_fkey" FOREIGN KEY ("rol_id") REFERENCES "rol"("rol_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "committeeMember" ADD CONSTRAINT "committeeMember_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "committeeMember" ADD CONSTRAINT "committeeMember_committee_type_id_fkey" FOREIGN KEY ("committee_type_id") REFERENCES "committeeType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chapterDirective" ADD CONSTRAINT "chapterDirective_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chapterDirective" ADD CONSTRAINT "chapterDirective_chapter_id_fkey" FOREIGN KEY ("chapter_id") REFERENCES "chapter"("chapter_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publication" ADD CONSTRAINT "publication_sec_id_fkey" FOREIGN KEY ("sec_id") REFERENCES "section"("sec_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publication" ADD CONSTRAINT "publication_language_lang_id_fkey" FOREIGN KEY ("language_lang_id") REFERENCES "language"("lang_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "file" ADD CONSTRAINT "file_pub_id_fkey" FOREIGN KEY ("pub_id") REFERENCES "publication"("pub_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "finalJournalIssue" ADD CONSTRAINT "finalJournalIssue_journal_id_fkey" FOREIGN KEY ("journal_id") REFERENCES "journal"("journal_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "issueArticle" ADD CONSTRAINT "issueArticle_issue_id_fkey" FOREIGN KEY ("issue_id") REFERENCES "finalJournalIssue"("issue_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "issueArticle" ADD CONSTRAINT "issueArticle_pub_id_fkey" FOREIGN KEY ("pub_id") REFERENCES "publication"("pub_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publicationCollaborator" ADD CONSTRAINT "publicationCollaborator_pub_id_fkey" FOREIGN KEY ("pub_id") REFERENCES "publication"("pub_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publicationCollaborator" ADD CONSTRAINT "publicationCollaborator_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review" ADD CONSTRAINT "review_pub_id_fkey" FOREIGN KEY ("pub_id") REFERENCES "publication"("pub_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review" ADD CONSTRAINT "review_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("user_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review" ADD CONSTRAINT "review_reviewer_type_id_fkey" FOREIGN KEY ("reviewer_type_id") REFERENCES "reviewerType"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "statePublication" ADD CONSTRAINT "statePublication_pub_id_fkey" FOREIGN KEY ("pub_id") REFERENCES "publication"("pub_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "statePublication" ADD CONSTRAINT "statePublication_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "publicationState"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "auditLog" ADD CONSTRAINT "auditLog_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;
