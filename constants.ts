import type { SkillCategory, Video, UserVideo, ExternalResource } from './types';
import { ChairIcon, SawIcon, TableIcon, PaintBrushIcon } from './components/Icons';

export const WOODWORKING_CATEGORIES: SkillCategory[] = [
  {
    id: 'chairs',
    name: 'Wooden Chairs',
    description: 'Learn to build everything from simple stools to complex armchairs. Master angles, joints, and finishing.',
    icon: ChairIcon,
  },
  {
    id: 'tables',
    name: 'Tables & Desks',
    description: 'Construct sturdy and beautiful tables. Explore designs from rustic farmhouse to modern minimalist.',
    icon: TableIcon,
  },
  {
    id: 'joinery',
    name: 'Joinery Techniques',
    description: 'The heart of woodworking. Master dovetails, mortise and tenon, and other essential joints.',
    icon: SawIcon,
  },
  {
    id: 'finishing',
    name: 'Finishing & Staining',
    description: 'Protect and beautify your projects. Learn about oils, varnishes, stains, and polishing techniques.',
    icon: PaintBrushIcon,
  },
];

export const MOCK_VIDEO_DATA: Record<string, Video[]> = {
  chairs: [
    { id: 'h-a-6n-j-Yc', title: 'Making a Modern Windsor Chair', channel: 'Ishitani Furniture', thumbnail: 'https://i.ytimg.com/vi/h-a-6n-j-Yc/hqdefault.jpg' },
    { id: '_u-701sO5-c', title: 'Build a Minimalist Plywood Chair', channel: 'HomeMadeModern', thumbnail: 'https://i.ytimg.com/vi/_u-701sO5-c/hqdefault.jpg' },
    { id: 'W4_2NG_DA1k', title: 'Making a Wegner Style Lounge Chair', channel: 'Third Coast Craftsman', thumbnail: 'https://i.ytimg.com/vi/W4_2NG_DA1k/hqdefault.jpg' },
    { id: 'k_b-MGZo9B4', title: 'The Easiest DIY Chair You\'ll Ever Build', channel: '731 Woodworks', thumbnail: 'https://i.ytimg.com/vi/k_b-MGZo9B4/hqdefault.jpg' },
    { id: 'yv-sW6sC5iI', title: 'Building A Sculpted Rocking Chair', channel: 'Crafted Workshop', thumbnail: 'https://i.ytimg.com/vi/yv-sW6sC5iI/hqdefault.jpg' },
  ],
  tables: [
    { id: 'J9_26j-s-cQ', title: 'Building a Trestle Dining Table', channel: 'The Wood Whisperer', thumbnail: 'https://i.ytimg.com/vi/J9_26j-s-cQ/hqdefault.jpg' },
    { id: '8-C39-a4k-8', title: 'Modern Outdoor Coffee Table Build', channel: 'Crafted Workshop', thumbnail: 'https://i.ytimg.com/vi/8-C39-a4k-8/hqdefault.jpg' },
    { id: 'f_2X_n0g0v0', title: 'Build a Waterfall River Table', channel: 'Blacktail Studio', thumbnail: 'https://i.ytimg.com/vi/f_2X_n0g0v0/hqdefault.jpg' },
    { id: 'U9o23_A-n-M', title: 'Making a Round Pedestal Dining Table', channel: 'John Malecki', thumbnail: 'https://i.ytimg.com/vi/U9o23_A-n-M/hqdefault.jpg' },
    { id: '5aK4y4s0S-g', title: 'DIY Modern Plywood Coffee Table', channel: 'Crafted Workshop', thumbnail: 'https://i.ytimg.com/vi/5aK4y4s0S-g/hqdefault.jpg' },
  ],
  joinery: [
    { id: 'aY-P-m2QC-s', title: '3 Ways to Make Mortise & Tenon Joints', channel: 'Fix This Build That', thumbnail: 'https://i.ytimg.com/vi/aY-P-m2QC-s/hqdefault.jpg' },
    { id: 'zVayT0IqD-I', title: 'The Ultimate Guide to Dovetails', channel: 'Rob Cosman', thumbnail: 'https://i.ytimg.com/vi/zVayT0IqD-I/hqdefault.jpg' },
    { id: '_bUh-m8-L-k', title: 'The Japanese Castle Joint (No Glue, No Nails)', channel: 'Dorian Bracht', thumbnail: 'https://i.ytimg.com/vi/_bUh-m8-L-k/hqdefault.jpg' },
    { id: '_yN5EAD-0-Y', title: '10 Woodworking Joints for Beginners', channel: 'Steve Ramsey', thumbnail: 'https://i.ytimg.com/vi/_yN5EAD-0-Y/hqdefault.jpg' },
  ],
  finishing: [
    { id: 'Ea_z8dYt12s', title: 'How to Apply a Perfect Oil Finish', channel: 'Thomas Johnson Furniture', thumbnail: 'https://i.ytimg.com/vi/Ea_z8dYt12s/hqdefault.jpg' },
    { id: '6kU0a22AxzM', title: 'Stop Making This Finishing Mistake!', channel: 'Stumpy Nubs', thumbnail: 'https://i.ytimg.com/vi/6kU0a22AxzM/hqdefault.jpg' },
    { id: '2eKbgW-G-jA', title: 'How to Get a Glass-Smooth Polyurethane Finish', channel: 'Woodworking for Mere Mortals', thumbnail: 'https://i.ytimg.com/vi/2eKbgW-G-jA/hqdefault.jpg' },
    { id: 'e6AnT3aB24g', title: 'The Secret to a Perfect Wax Finish', channel: 'The English Woodworker', thumbnail: 'https://i.ytimg.com/vi/e6AnT3aB24g/hqdefault.jpg' },
  ],
};

export const MOCK_COMMUNITY_VIDEO_DATA: UserVideo[] = [
    { id: 'comm_finishing_1', youtubeId: '5-Pa7vUSyFE', title: 'My homemade beeswax finish test', uploaderName: 'Sarah G.', description: 'Testing a simple, non-toxic beeswax and mineral oil finish. Gives a beautiful matte sheen.', likes: 112, thumbnail: 'https://i.ytimg.com/vi/5-Pa7vUSyFE/hqdefault.jpg', skillCategoryId: 'finishing', skillCategoryName: 'Finishing' },
    { id: 'comm_joinery_1', youtubeId: '2m-tLGlWhT4', title: 'My first mortise and tenon joint!', uploaderName: 'Mike B.', description: 'It was tough but rewarding. Sharing my process and the mistakes I made along the way.', likes: 88, thumbnail: 'https://i.ytimg.com/vi/2m-tLGlWhT4/hqdefault.jpg', skillCategoryId: 'joinery', skillCategoryName: 'Joinery' },
    { id: 'comm_table_1', youtubeId: 'tU-suO4kexU', title: 'Building the Crafted Workshop Coffee Table', uploaderName: 'Emily W.', description: 'My take on the modern outdoor table. I used cedar instead of white oak. Came out great!', likes: 45, thumbnail: 'https://i.ytimg.com/vi/tU-suO4kexU/hqdefault.jpg', skillCategoryId: 'tables', skillCategoryName: 'Tables & Desks' },
    { id: 'comm_chair_2', youtubeId: 'o-YBDTqX_ZU', title: 'Quick tip for seat sanding', uploaderName: 'John S.', description: 'This little trick with a card scraper saved me hours of sanding the seat contour.', likes: 34, thumbnail: 'https://i.ytimg.com/vi/o-YBDTqX_ZU/hqdefault.jpg', skillCategoryId: 'chairs', skillCategoryName: 'Wooden Chairs' },
    { id: 'comm_chair_1', youtubeId: '1zZzK42-k1c', title: 'My simpler take on the Ishitani chair', uploaderName: 'Jane D.', description: 'I don\'t have a lathe, so I used a different method for the legs. Still looks great!', likes: 12, thumbnail: 'https://i.ytimg.com/vi/1zZzK42-k1c/hqdefault.jpg', skillCategoryId: 'chairs', skillCategoryName: 'Wooden Chairs' },
];

export const EXTERNAL_RESOURCES: ExternalResource[] = [
  {
    name: 'Skillshare Woodworking',
    description: 'Explore thousands of creative classes, from joinery to finishing, taught by industry experts.',
    url: 'https://www.skillshare.com/en/search?query=woodworking',
    logo: 'https://picsum.photos/seed/skillshare/80/80'
  },
  {
    name: 'Udemy Woodworking Courses',
    description: 'A vast library of video courses on specific woodworking topics, available on demand.',
    url: 'https://www.udemy.com/topic/woodworking/',
    logo: 'https://picsum.photos/seed/udemy/80/80'
  },
  {
    name: 'Fine Woodworking',
    description: 'A premium resource for in-depth articles, video workshops, and project plans from master craftspeople.',
    url: 'https://www.finewoodworking.com/',
    logo: 'https://picsum.photos/seed/finewoodworking/80/80'
  },
  {
    name: 'The Wood Whisperer Guild',
    description: 'An online woodworking school with comprehensive project-based courses for all skill levels.',
    url: 'https://thewoodwhispererguild.com/',
    logo: 'https://picsum.photos/seed/woodwhisperer/80/80'
  }
];