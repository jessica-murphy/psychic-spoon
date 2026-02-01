import fs from 'fs';

const dir = "data";
const filename = "contents.json";
const path = dir + "/" + filename;

fs.unlink(path, (err) => {
  if (err != null && err.errno === -2) {
    console.log(path, "does not exist.");
  } else if (err) {
    throw err;
  } else {
    console.log(path, "was deleted.");
  }

  const contents = {
    "contents": {}
  };

  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const rawData = fs.readFileSync(dir + "/" + file, 'utf8');
    const entry = JSON.parse(rawData);
    contents.contents[entry.id] = entry.title;
  })

  const json = JSON.stringify(contents, null, 2);
  console.log(json);
  fs.writeFileSync(path,
      JSON.stringify(contents, null, 2));
});
