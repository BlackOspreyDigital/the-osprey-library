export const discord = 'https://discord.gg/Qad36zEp4K';
export const repo = 'https://github.com/BlackOspreyDigital/CrescendoEngine';
export const guide = (file:string) => repo + '/blob/main/docs/' + file + '.md';
export const systems = [
  ['Spectra editor','Shape terrain, lay roads and play through a scene in the editor.','spectra'],
  ['Vulkan rendering','Explore HDR shading, cascaded shadows and screen-space reflections.','rendering'],
  ['Gameplay & simulation','Connect C++ gameplay to Jolt physics and miniaudio through a project session.','runtime'],
  ['Asset pipeline','Turn source images into textures and package project content into PAK archives.','assets'],
  ['Engine architecture','Trace how the engine manages scenes, resources and project lifetimes.','architecture'],
  ['SDK distribution','Link a standalone project to Crescendo with CMake.','SDK_DISTRIBUTION']
];
export const captures: {title:string; poster?:string; video?:string; alt:string; prototype?:boolean}[] = [
  {prototype:true,title:'Principled materials',poster:'/images/bsdf/drag2.webp',alt:'Purple dragon in the early material editor'},
  {prototype:true,title:'Surf', poster:'/images/surf.png', video:'', alt:'Curved ramps over the ocean in the Surf prototype'},
  {prototype:true,title:'Voxel generation', poster:'/images/vox.png', video:'', alt:'A character facing a spherical voxel world'},
  {prototype:true,title:'Crescenduck', poster:'/images/Crescenduck.png', video:'', alt:'Yellow duck material study'}
];

export const products = [
  ['Crescendo Engine','/crescendo/','Explore the renderer, runtime and asset tools.'],
  ['Spectra Editor','/spectra/','Shape terrain, place roads and play-test a scene.'],
  ['Development SDK','/sdk/','Connect your own C++ project to Crescendo.']
];
export const sections = [
  ...products,
  ['Showcase','/showcase/','Engine captures and experiments'],
  ['Development journal','/journal/','Engineering notes, builds and commits'],
  ['Documentation','/docs/','Getting started, CMake and public headers'],
  ['Community','/contribute/','Documentation contributions and issue reports'],
  ['Join Discord →',discord,'Black Osprey Digital community and project updates'],
  ['Licensing','/license/','MIT and third-party notices']
];
export const menus = [
  {label:'Engine', links:sections.slice(0,4)},
  {label:'Technology', links:systems.map(([name,,file])=>[name,destination(file)])},
  {label:'Resources', links:sections.slice(4)}
];

export function destination(file:string) {
  if(file==='spectra') return '/spectra/';
  if(file==='SDK_DISTRIBUTION') return '/sdk/';
  return '/technology/'+file+'/';
}

export const topics:Record<string,string[]> = {
  rendering:[
    'Material shading','The Vulkan renderer shades materials in HDR. Screen-space reflections add detail from the visible scene.',
    'Lighting a scene','Combine cascaded sun shadows with local lights and ambient probes. Use the same camera angle when comparing material settings.'
  ],
  runtime:[
    'Project sessions','A ProjectSession connects your game to the engine. Keep gameplay logic in the project and choose which services the engine manages.',
    'Physics and sound','Use Jolt for rigid bodies and miniaudio for sound. Check collider scale and listener position when testing a scene in motion.'
  ],
  assets:[
    'Texture preparation','Import material images and inspect their mip levels. The engine can also read native KTX2 textures.',
    'Content archives','Package data/ and tags/ into a PAK. Distribute the executable and its runtime dependencies separately.'
  ],
  architecture:[
    'CrescendoCore','The core static library manages scene lifetimes and runtime services. A project links against the public SDK headers.',
    'Resource paths','The virtual filesystem separates engine resources, project content, user state and generated caches.'
  ]
};
