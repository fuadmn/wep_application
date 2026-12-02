export const categories = ['World', 'Business', 'Technology', 'Culture', 'Science', 'Opinion']

export const articles = [
  {
    id: 'cities-after-dark',
    category: 'Culture',
    title: 'The cities that never sleep are learning to slow down',
    summary: 'From late-night libraries to car-free streets, a new urban rhythm is taking shape after dark.',
    author: 'Maya Ellison',
    date: 'May 21, 2025',
    readTime: '6 min read',
    image: 'photo-1519608487953-e999c86e7455',
    featured: true,
  },
  {
    id: 'clean-energy-grid',
    category: 'Business',
    title: 'A cleaner grid is changing the way we think about power',
    summary: 'A wave of battery projects is making renewable energy more reliable than ever.',
    author: 'Daniel Park',
    date: 'May 21, 2025',
    readTime: '4 min read',
    image: 'photo-1473341304170-971dccb5ac1e',
  },
  {
    id: 'ai-classroom',
    category: 'Technology',
    title: 'Inside the classroom where AI is a creative partner',
    summary: 'Teachers are finding thoughtful ways to bring new tools into old lessons.',
    author: 'Priya Raman',
    date: 'May 20, 2025',
    readTime: '7 min read',
    image: 'photo-1509062522246-3755977927d7',
  },
  {
    id: 'ocean-mapping',
    category: 'Science',
    title: 'Mapping the ocean floor, one quiet discovery at a time',
    summary: 'A global research effort is revealing the hidden landscapes beneath the waves.',
    author: 'Oliver James',
    date: 'May 20, 2025',
    readTime: '5 min read',
    image: 'photo-1518837695005-2083093ee35b',
  },
  {
    id: 'global-markets',
    category: 'World',
    title: 'The new trade routes connecting a changing world',
    summary: 'Ports and railways are becoming the unlikely protagonists of a global reset.',
    author: 'Amara Okafor',
    date: 'May 19, 2025',
    readTime: '8 min read',
    image: 'photo-1494412574643-35d324698f2b',
  },
  {
    id: 'the-art-of-attention',
    category: 'Opinion',
    title: 'In a noisy world, paying attention is an act of care',
    summary: 'What we choose to notice says more about our values than we think.',
    author: 'Theo Bennett',
    date: 'May 19, 2025',
    readTime: '3 min read',
    image: 'photo-1470770841072-f978cf4d019e',
  },
]

export const imageUrl = (image, width = 1200) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`
