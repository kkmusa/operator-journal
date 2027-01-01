export function normalize(value){
 return typeof value==='string'?value.trim().toUpperCase().replace(/\s+/g,''):''
}

export function prepareInventory(db){
 db.exec(`CREATE TABLE IF NOT EXISTS equipment(
  pad TEXT NOT NULL, kind TEXT NOT NULL, number TEXT NOT NULL,
  agzu TEXT NOT NULL DEFAULT '', author TEXT NOT NULL,
  PRIMARY KEY(pad,kind,number))`)
 const upsert=db.prepare(`INSERT INTO equipment(pad,kind,number,agzu,author) VALUES(?,?,?,?,?)
  ON CONFLICT(pad,kind,number) DO UPDATE SET agzu=excluded.agzu,author=excluded.author`)
 const add=db.prepare('INSERT OR IGNORE INTO equipment(pad,kind,number,agzu,author) VALUES(?,?,?,?,?)')
 const get=db.prepare('SELECT pad as k, kind, number, agzu FROM equipment WHERE pad=? ORDER BY rowid')
 const valid=/^[0-9A-ZА-ЯЁ][0-9A-ZА-ЯЁ./-]{0,19}$/u
 return {
  list:pads=>pads.flatMap(k=>get.all(k)),
  update(b,user){
   const kind=b.kind, agzu=normalize(b.agzu)
   if(!['Замер','ППД','АГЗУ'].includes(kind)||!Array.isArray(b.numbers)||!b.numbers.length||b.numbers.length>1000)return false
   const numbers=new Set(b.numbers.map(normalize))
   if([...numbers].some(n=>!valid.test(n))||agzu&&(!valid.test(agzu)||kind!='Замер'))return false
   db.exec('BEGIN')
   try{
    if(agzu)add.run(b.k,'АГЗУ',agzu,'',user)
    for(const n of numbers){
     const statement=agzu||b.clear===true?upsert:add
     statement.run(b.k,kind,n,agzu,user)
    }
    db.exec('COMMIT')
    return true
   }catch(e){db.exec('ROLLBACK');throw e}
  }
 }
}
