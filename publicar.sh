#!/bin/bash
# Publica o site e as regras no Firebase. Feito para o Google Cloud Shell, com a conta dona do projeto.
set -e
cd "$(dirname "$0")"
npx --yes firebase-tools@14 deploy --only firestore:rules,hosting --project balcaopro-9cb82
