
const fs = require('fs');
const { BabyName, Gender, PoetryType } = require('../lib/index.js');

function createNames(gender) {
  const names = BabyName.generate({
    source: [PoetryType.SHI_JING, PoetryType.CHU_CI, PoetryType.LUN_YU ,PoetryType.SONG_CI, PoetryType.TANG_SHI, PoetryType.SONG_SHI],
    surname: '王',
    count: 10000,
    allowGeneral: false,
    singleNameWeight: 50,
    gender,
  });
  return names;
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
  const resourcePath = './namelist-boy.txt';
  const gender = Gender.BOY;
  const data = createNames(gender);
  writeNames(resourcePath, data);
}


function createGirls() {
  const resourcePath = './namelist-girl.txt';
  const gender = Gender.GIRL;
  const data = createNames(gender);
  writeNames(resourcePath, data);
}

createBoys();
createGirls();
