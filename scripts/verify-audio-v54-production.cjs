const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');

const root=path.resolve(__dirname,'..');
const preset=require('../audio-v54/preset.json');
const ffmpeg=process.env.FFMPEG_PATH||'ffmpeg';
const ffprobe=process.env.FFPROBE_PATH||(ffmpeg==='ffmpeg'?'ffprobe':path.join(path.dirname(ffmpeg),'ffprobe.exe'));
const selected=Object.entries(preset.settings.cues).filter(([,cue])=>cue.on).map(([id,cue])=>({id,variant:cue.variant}));
const pairs=selected.map(({id,variant})=>({id,ogg:`audio-lab-b3/sfx/${id}-${variant}.ogg`,m4a:`audio-v54/fallback/sfx/${id}-${variant}.m4a`}));
pairs.push({id:'bgm',ogg:`audio-lab-b3/bgm/bgm-${preset.settings.bgm.variant}.ogg`,m4a:`audio-v54/fallback/bgm/bgm-${preset.settings.bgm.variant}.m4a`});

function run(command,args){
  const result=spawnSync(command,args,{cwd:root,encoding:'utf8',maxBuffer:16*1024*1024});
  if(result.status!==0)throw new Error(`${path.basename(command)} failed for ${args.at(-1)}\n${result.stderr}`);
  return `${result.stdout||''}\n${result.stderr||''}`;
}
function last(text,pattern){const values=[...text.matchAll(pattern)];return values.length?Number(values.at(-1)[1]):null}
function analyze(file){
  const absolute=path.join(root,file),bytes=fs.readFileSync(absolute);
  const probe=JSON.parse(run(ffprobe,['-v','error','-show_entries','format=duration,bit_rate:stream=codec_name,sample_rate,channels','-of','json',file]));
  const stream=probe.streams[0]||{},loud=run(ffmpeg,['-hide_banner','-nostats','-i',file,'-af','ebur128=peak=true','-f','null','NUL']);
  return {file,bytes:bytes.length,sha256:crypto.createHash('sha256').update(bytes).digest('hex'),codec:stream.codec_name,sampleRate:Number(stream.sample_rate),channels:stream.channels,bitRate:Number(probe.format.bit_rate),durationSeconds:Number(Number(probe.format.duration).toFixed(3)),integratedLufs:last(loud,/Integrated loudness:\s+I:\s+(-?[\d.]+) LUFS/g),truePeakDbfs:last(loud,/True peak:\s+Peak:\s+(-?[\d.]+) dBFS/g)};
}

const report={version:preset.version,generatedAt:new Date().toISOString(),pairs:pairs.map(pair=>({id:pair.id,ogg:analyze(pair.ogg),m4a:analyze(pair.m4a)}))};
for(const pair of report.pairs){
  assert.equal(pair.ogg.codec,'vorbis',pair.ogg.file);assert.equal(pair.m4a.codec,'aac',pair.m4a.file);
  assert.equal(pair.ogg.sampleRate,48000,pair.ogg.file);assert.equal(pair.m4a.sampleRate,48000,pair.m4a.file);
  assert(pair.ogg.durationSeconds>.05,pair.ogg.file);assert(Math.abs(pair.ogg.durationSeconds-pair.m4a.durationSeconds)<=.03,pair.id);
  assert(pair.ogg.truePeakDbfs<=-1,pair.ogg.file);assert(pair.m4a.truePeakDbfs<=-1,pair.m4a.file);
  if(pair.ogg.integratedLufs>-60&&pair.m4a.integratedLufs>-60)assert(Math.abs(pair.ogg.integratedLufs-pair.m4a.integratedLufs)<=.5,pair.id);
}
fs.writeFileSync(path.join(root,'audio-v54','ANALYSIS-V5.4.2.json'),JSON.stringify(report,null,2)+'\n');
console.log(`Verified ${report.pairs.length} OGG/AAC production pairs at 48 kHz`);
