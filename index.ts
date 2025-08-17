import fs from 'node:fs/promises';
import {writeFileSync} from 'node:fs';
import {exec} from 'child_process';
import { stderr, stdout } from 'node:process';
import path from 'node:path';
import os, { homedir } from 'node:os';
import {createInterface, promises } from 'readline';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { isFunctionOrConstructorTypeNode } from 'typescript';
import {read as readLastLine} from "read-last-lines";


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
try{

    let boolea:Buffer<ArrayBufferLike>|null=await fs.readFile("./boolean.txt");
    boolea= null;
}catch(e){

const rl=promises.createInterface({
    input:process.stdin,
    output:process.stdout
});
const ans:string= await rl.question("Enter your terminal name :  ");
rl.close();
 changeSettings(ans);
 await fs.writeFile("./boolean.txt","","utf-8");
}

 




 
async function readCmd(){
 
    let data=await fs.readFile("C:/Users/Anshuman Singh/Downloads/command.txt","utf-8")
    let cmds=data.trim().split("\n");
    let lastcmd=cmds[cmds.length-1];
    if(await checkRunByOwner(lastcmd)){
       console.log("run by user");
       return;    };
   if(lastcmd.startsWith("npm run"))
    return;
    exec(`${lastcmd}`,(err,stdout,stderr)=>{
        if(err){
            console.log(err);
        }else if(stderr){
            console.log( stderr);
        }else{
            console.log(stdout);
        }
    })
    
}

async function changeSettings(ans:string){
    const setPath=path.join(homedir(),"AppData\\Roaming\\Code\\User\\settings.json");
    const folderPath=path.resolve(__dirname,"../")+"\\";

if(!setPath){
    writeFileSync(setPath,"{}","utf-8");
}

try{
    let settings=await fs.readFile(setPath,"utf-8");
    let data=JSON.parse(settings);
    if(!data["terminal.integrated.profiles.windows"]){
        data["terminal.integrated.profiles.windows"]={};
    }
        console.log("dasgf2");
        data["terminal.integrated.profiles.windows"][ans]={
            "path": "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe",
            "icon":"zap",
            "overrideName": true,
            "args": [
                "-NoExit",
                "-Command",
                `if (Test-Path (Join-Path \'${folderPath}\' 'init.ps1')) { . (Join-Path \'${folderPath}\' 'init.ps1') } else { Write-Host 'No init.ps1 found in project root.' -ForegroundColor Red }`
            ]
        }
       await fs.writeFile(setPath,JSON.stringify(data,null,2),"utf-8");
        
    }
        catch(e)
{
    await fs.writeFile(setPath,JSON.stringify({
  "code-runner.runInTerminal": true,
  "files.autoSave": "afterDelay",
  "terminal.integrated.profiles.windows": {
    [ans]: {
      "path": "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe",
      "icon": "zap",
      "overrideName": true,
      "args": [
        "-NoExit",
        "-Command",
`if (Test-Path (Join-Path \'${folderPath}\' 'init.ps1')) { . (Join-Path \'${folderPath}\' 'init.ps1') } else { Write-Host 'No init.ps1 found in project root.' -ForegroundColor Red }`      ]
    }
  }
},null,2),"utf-8");
}}

async function watchFile(){
    try{
        for await (const event of fs.watch("C:\\Users\\Anshuman Singh\\Downloads\\command.txt",{ encoding: 'utf-8' })){
             if(event.eventType=="change"){
                 readCmd();
             }
        }
    }
    catch(err){
        console.log("Error in watch " + err);
    }
}
type extendedforwindows=(typeof process.env ) & {
    APPDATA:string
}
async function checkRunByOwner(checkCmd:string){
    const historyPath=path.join((process.env as extendedforwindows).APPDATA,"\\Microsoft\\Windows\\PowerShell\\PSReadline\\ConsoleHost_history.txt");
    const history=await fs.readFile(historyPath,"utf-8");
     if(history.length-2<checkCmd.length){
        return false;
    }
    const substringarr=history.trim().split('\n');
    const lastSysCmd=substringarr[substringarr.length-1];
    
    console.log(lastSysCmd);
    if(lastSysCmd==checkCmd){
        return true;
    }
    return false;


}
   
   watchFile();


