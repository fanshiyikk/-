
import { Category, WorkItem } from './types';

export const PORTFOLIO_DATA: WorkItem[] = [
  {
    id: '1',
    title: 'The Whispering Pines',
    category: Category.LITERATURE,
    description: 'A short story exploring the silence between words in a mountain cabin.',
    content: `The pines didn't just sway; they whispered. Not in human tongues, but in the friction of needles and the sigh of wind. Elias sat on the porch, his coffee growing cold, listening to the secrets of a thousand years. Every crackle of the wood below him was a response to the forest's eternal dialogue...`,
    imageUrl: 'https://picsum.photos/id/10/800/600',
    date: '2024-05-12',
    tags: ['Fiction', 'Nature', 'Solitude']
  },
  {
    id: '2',
    title: 'Fragmented Reality',
    category: Category.ART,
    description: 'Digital exploration of cubism through a modern urban lens.',
    imageUrl: 'https://picsum.photos/id/101/800/1000',
    date: '2024-03-20',
    tags: ['Digital Art', 'Abstract', 'Urban']
  },
  {
    id: '3',
    title: 'Obsidian Mornings',
    category: Category.PHOTOGRAPHY,
    description: 'A black and white series capturing dawn in Reykjavik.',
    imageUrl: 'https://picsum.photos/id/116/1000/800',
    date: '2023-11-05',
    tags: ['B&W', 'Landscape', 'Iceland']
  },
  {
    id: '4',
    title: 'Midnight in Shinjuku',
    category: Category.PHOTOGRAPHY,
    description: 'Neon reflections on wet pavement during a summer rainstorm.',
    imageUrl: 'https://picsum.photos/id/132/800/800',
    date: '2024-01-15',
    tags: ['Street', 'Neon', 'Japan']
  },
  {
    id: '5',
    title: 'Ephemeral Echoes',
    category: Category.LITERATURE,
    description: 'A collection of haikus inspired by the changing seasons.',
    content: `Winter: \nWhite petals falling,\nSilence blankets the valley,\nBreath becomes a ghost.\n\nSpring:\nGreen veins pulsing fast,\nSunlight drinks the morning dew,\nLife stirs in the mud.`,
    imageUrl: 'https://picsum.photos/id/163/800/600',
    date: '2023-12-01',
    tags: ['Poetry', 'Haiku', 'Seasons']
  },
  {
    id: '6',
    title: 'Golden Hour Dream',
    category: Category.ART,
    description: 'Oil painting technique replicated in digital medium.',
    imageUrl: 'https://picsum.photos/id/175/800/1000',
    date: '2024-04-10',
    tags: ['Painting', 'Light', 'Impressionism']
  }
];
