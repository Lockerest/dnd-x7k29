// Phase-change cutscene clips (FLUX 3 Max, 5 s, silent, on the Creative Claw CDN).
// Each clip starts on the boss's portrait for one phase and ends on the next,
// so put it on the sheet of the phase that is ending and press Play cinematic
// at its phase gate.
const V = 'https://cdn.creativeclaw.co/u/59c4c4dc/videos/'

export const PHASE_CLIPS: readonly { readonly n: string; readonly v: string }[] = [
  { n: 'Aethelric: phase 1 to 2 (golden)', v: `${V}e22fae93-a2f2-4c48-a094-ee43b21859d3.mp4` },
  { n: 'Arachne: human to spider', v: `${V}d3cf5856-eadf-412d-b76a-22b23c4736a6.mp4` },
  { n: 'Kernunos: phase 1 to 2 (rot)', v: `${V}bfbf77cc-7438-4d96-87ab-5704fe4ebb7f.mp4` },
  { n: 'Kernunos: phase 2 to 3 (rooted)', v: `${V}d23157b0-d90f-41bf-923b-a09582d20282.mp4` },
  { n: 'Nameless King: phase 1 to 2 (Shoryu falls)', v: `${V}7d4fa1fc-3d0c-4476-8166-d26b54a7b205.mp4` },
  { n: 'Nameless King: phase 2 to 3 (cloud dragon)', v: `${V}9df6a578-43a9-45f2-92fb-7b7df06a1843.mp4` },
  { n: "Odi'ram: phase 1 to 2 (unbound)", v: `${V}f56f5e79-2dc4-4a2d-a7e9-ba010a8d1087.mp4` },
  { n: "Odi'ram: phase 2 to 3 (blue fire)", v: `${V}06aa559c-5047-40fe-a18f-ee625fd74091.mp4` },
  { n: 'Xibalba: phase 1 to 2', v: `${V}768915d2-5d4b-4f0f-b748-287de96e6f30.mp4` },
  { n: 'Xibalba: phase 2 to 3 (singularity)', v: `${V}64f01637-d6b4-499b-b9fc-211355611d69.mp4` },
  { n: "Izat'al: human to dragon (the Wave)", v: `${V}3c5c1568-1a41-4e53-bfde-19c9bbd970b2.mp4` },
  { n: "Izat'al: dragon to the monster", v: `${V}741be3dd-247d-4a37-a946-bb3a912f9bf3.mp4` },
  { n: 'Azael: unchained', v: `${V}c463159c-d939-4a1b-999d-b53923c559f3.mp4` },
  { n: 'Zarael: faceless', v: `${V}322fd194-b6fc-43a6-abce-dc980bde453b.mp4` },
  { n: 'Desidia: nightmare', v: `${V}de7b0833-b179-40f0-9a75-b5da53ba324f.mp4` },
  { n: 'Iniha Yunvra: brood mother', v: `${V}969b964d-cbde-4080-a78e-d2ad04f01b57.mp4` },
  { n: 'Cadmus: the throne wakes', v: `${V}ef079d94-cd61-4270-a09c-1b4420be18ea.mp4` },
  { n: 'Aldrich: the gods break through', v: `${V}0bbf0c06-2858-40b8-aec4-6bd2f63a18d8.mp4` },
  { n: 'Tenjin: red thunder', v: `${V}86bfe2db-40d2-4864-a109-d0ff61c6048f.mp4` },
]
