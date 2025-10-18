import {db,pool} from '../server/db/db';
import * as schema from '../server/db/schema';
import {seed} from 'drizzle-seed';

const seedDB = async () =>{
  await seed(db, schema).refine((funcs)=>({
    todos:{
      columns:{
        title: funcs.valuesFromArray({
          values:['Buy groceries', 'Read a book', 'Write code', 'Go for a walk', 'Cook dinner'],
        }),
        description: funcs.valuesFromArray({
          values:['at 5pm', 'weekly', 'carefully', undefined],
        }),
      },
    },
  }));
};

seedDB().then(() => {
  console.log('seeded database successfully');
  return pool.end();
}).catch((err)=>{
  console.error(`failed to seed database: \n${err}`);  
  return pool.end();
})
