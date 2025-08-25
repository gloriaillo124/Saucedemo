echo 'initialise new projet'
npm init -y

echo 'install cypress'
npm install cypress --save-dev

echo 'open cypress'
npx cypress open

echo 'run headless'
npx cypress run

echo 'install grep'
npm install -D cypress-grep

echo 'run with tag'
npx cypress run --env grepTags=smoke

echo 'run with tags'
npx cypress run --env grepTags="smoke,regression"

echo 'lancer des reports'
npm i cypress-mochawesome-reporter
