import rupak from '../media/rupak_kanti_deb.png?w=320;640&format=avif;webp;png&as=picture'
import shihab from '../media/shihab.png?w=320;640&format=avif;webp;png&as=picture'
import sultan from '../media/sultan_ahmed.png?w=320;640&format=avif;webp;png&as=picture'
import ah_rahi from '../media/ah_rahi.png?w=320;640&format=avif;webp;png&as=picture'
import type { Picture } from '../lib/picture'

export type TeamMember = { name: string; role: string; photo: Picture | null }

export const team: TeamMember[] = [
  // TODO(client): app/media/ah_rahi.png is currently a byte-for-byte copy of shihab.png,
  // so a placeholder is shown. Replace the file, then restore:
  //   import ahRahi from '../media/ah_rahi.png?w=320;640&format=avif;webp;png&as=picture'
  { name: 'MD Azizul Hakim Rahi', role: 'Chairperson & Chief Executive Officer', photo: ah_rahi },
  { name: 'Rupak Kanti Deb', role: 'Executive Director', photo: rupak },
  { name: 'Md Shihab Uddin', role: 'Chief Operating Officer & Executive Director', photo: shihab },
  { name: 'Sultan Ahmed', role: 'Executive Director', photo: sultan },
]
