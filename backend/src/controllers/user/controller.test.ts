import {describe, test, expect} from 'vitest'
import {countElo} from './controller.ts'
import { User } from './user.ts'

describe("countElo",()=>{
    test("victory",()=>{
        const user=new User(1,'Lackó',1200,1200,'laci@maci.hu','asdashdfsdgfluisdluig',5)
        const opponent=new User(2,'Tamás',1350,1400,'tomi@maci.hu','gfhhhfsdgfluisdluig',5)
        const score=1
        expect(countElo(user,opponent,score)).toBe(1228)
    })
    test("Draw",()=>{
        const user=new User(1,'Lackó',1200,1200,'laci@maci.hu','asdashdfsdgfluisdluig',5)
        const opponent=new User(2,'Tamás',1350,1400,'tomi@maci.hu','gfhhhfsdgfluisdluig',5)
        const score=0.5
        expect(countElo(user,opponent,score)).toBe(1208)
    })
    test("Defeat",()=>{
        const user=new User(1,'Lackó',1200,1200,'laci@maci.hu','asdashdfsdgfluisdluig',5)
        const opponent=new User(2,'Tamás',1350,1400,'tomi@maci.hu','gfhhhfsdgfluisdluig',5)
        const score=0
        expect(countElo(user,opponent,score)).toBe(1188)
    })
})