
const fs = require('fs');
const { BabyName, Gender, PoetryType } = require('../lib/index.js');

function createNames(gender) {
  const surname= '王'
  const names = BabyName.generate({
    source: [PoetryType.SHI_JING, PoetryType.CHU_CI, PoetryType.LUN_YU ,PoetryType.SONG_CI, PoetryType.TANG_SHI, PoetryType.SONG_SHI],
    surname,
    count: 1,
    allowGeneral: false,
    singleNameWeight: 10,
    gender,
  });
  return names.map(item => ({...item, name: `${surname}${item.name}`}));
}

function writeNames(resourcePath, data) {
  const lines = [];
  for (const item of data) {
    lines.push([item.name, item.sentence, item.title].join('\t'));
  }

  fs.writeFileSync(resourcePath, lines.join('\n\n'), {
    encoding: 'utf-8',
  });
}


function createBoys() {
  const data = createNames(Gender.BOY);
  writeNames('./namelist-boy.txt', data);
}


function createGirls() {
  const data = createNames(Gender.GIRL);
  writeNames('./namelist-girl.txt', data);
}

createBoys();
createGirls();
