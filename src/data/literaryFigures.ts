/**
 * Biographical data for Gothic and Romantic literary figures
 * Each figure includes their life journey with geographical locations and significant events
 */

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Location {
  id: string;
  city: string;
  country: string;
  coordinates: Coordinates;
  year: number;
  event: string;
  description: string;
  significance: string;
}

export interface LiteraryFigure {
  id: string;
  name: string;
  dates: string;
  color: string;
  summary: string;
  locations: Location[];
}

export const literaryFigures: LiteraryFigure[] = [
  {
    id: 'poe',
    name: 'Edgar Allan Poe',
    dates: '1809-1849',
    color: '#8B0000', // Dark red
    summary: 'American writer, poet, and literary critic known for his macabre and Gothic tales.',
    locations: [
      {
        id: 'poe-boston',
        city: 'Boston',
        country: 'USA',
        coordinates: { lat: 42.3601, lng: -71.0589 },
        year: 1809,
        event: 'Birth',
        description: 'Born on January 19, 1809, to actor parents Elizabeth Arnold Hopkins Poe and David Poe Jr.',
        significance: 'Beginning of one of America\'s most influential literary careers'
      },
      {
        id: 'poe-richmond',
        city: 'Richmond',
        country: 'USA',
        coordinates: { lat: 37.5407, lng: -77.4360 },
        year: 1811,
        event: 'Early Childhood',
        description: 'Moved to Richmond after being orphaned at age two, taken in by the Allan family.',
        significance: 'Formative years that would influence his Gothic sensibilities'
      },
      {
        id: 'poe-london',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1815,
        event: 'Education Abroad',
        description: 'Attended school in England from 1815-1820 with the Allan family.',
        significance: 'Exposure to European Gothic literature and atmosphere'
      },
      {
        id: 'poe-charlottesville',
        city: 'Charlottesville',
        country: 'USA',
        coordinates: { lat: 38.0293, lng: -78.4767 },
        year: 1826,
        event: 'University',
        description: 'Attended University of Virginia, studying ancient and modern languages.',
        significance: 'Brief college experience marked by gambling debts'
      },
      {
        id: 'poe-baltimore',
        city: 'Baltimore',
        country: 'USA',
        coordinates: { lat: 39.2904, lng: -76.6122 },
        year: 1831,
        event: 'Literary Beginnings',
        description: 'Moved to live with his aunt Maria Clemm and began writing seriously.',
        significance: 'Published early poems and began developing his Gothic style'
      },
      {
        id: 'poe-philadelphia',
        city: 'Philadelphia',
        country: 'USA',
        coordinates: { lat: 39.9526, lng: -75.1652 },
        year: 1838,
        event: 'Major Works',
        description: 'Lived here 1838-1844, wrote "The Fall of the House of Usher" and "The Murders in the Rue Morgue".',
        significance: 'Most productive period, created defining works of Gothic literature'
      },
      {
        id: 'poe-newyork',
        city: 'New York City',
        country: 'USA',
        coordinates: { lat: 40.7128, lng: -74.0060 },
        year: 1844,
        event: 'The Raven',
        description: 'Wrote and published "The Raven" in 1845, achieving fame.',
        significance: 'His most famous work brought him celebrity status'
      },
      {
        id: 'poe-fordham',
        city: 'Fordham (Bronx)',
        country: 'USA',
        coordinates: { lat: 40.8621, lng: -73.8977 },
        year: 1846,
        event: 'Final Years',
        description: 'Moved to a cottage where his wife Virginia died of tuberculosis in 1847.',
        significance: 'Personal tragedy deepened his melancholic literary themes'
      },
      {
        id: 'poe-death',
        city: 'Baltimore',
        country: 'USA',
        coordinates: { lat: 39.2904, lng: -76.6122 },
        year: 1849,
        event: 'Death',
        description: 'Found delirious on October 3, died October 7 under mysterious circumstances.',
        significance: 'His mysterious death became as legendary as his tales of mystery'
      }
    ]
  },
  {
    id: 'byron',
    name: 'Lord Byron',
    dates: '1788-1824',
    color: '#4B0082', // Indigo
    summary: 'English poet and leading figure of the Romantic movement, known for his rebellious lifestyle.',
    locations: [
      {
        id: 'byron-london',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1788,
        event: 'Birth',
        description: 'Born January 22, 1788, as George Gordon Byron.',
        significance: 'Birth of one of Romanticism\'s most iconic figures'
      },
      {
        id: 'byron-nottingham',
        city: 'Nottinghamshire',
        country: 'England',
        coordinates: { lat: 53.0000, lng: -1.0000 },
        year: 1798,
        event: 'Inherited Estate',
        description: 'Inherited Newstead Abbey and the title of 6th Baron Byron.',
        significance: 'Became a peer of the realm, gaining social prominence'
      },
      {
        id: 'byron-cambridge',
        city: 'Cambridge',
        country: 'England',
        coordinates: { lat: 52.2053, lng: 0.1218 },
        year: 1805,
        event: 'Education',
        description: 'Studied at Trinity College, Cambridge, leading a dissolute lifestyle.',
        significance: 'Developed poetic skills and notorious reputation'
      },
      {
        id: 'byron-portugal',
        city: 'Lisbon',
        country: 'Portugal',
        coordinates: { lat: 38.7223, lng: -9.1393 },
        year: 1809,
        event: 'Grand Tour',
        description: 'Began Grand Tour of Mediterranean, inspiring "Childe Harold\'s Pilgrimage".',
        significance: 'Travel experiences shaped his Romantic poetry'
      },
      {
        id: 'byron-greece1',
        city: 'Athens',
        country: 'Greece',
        coordinates: { lat: 37.9838, lng: 23.7275 },
        year: 1810,
        event: 'Greek Adventures',
        description: 'Fell in love with Greece, its culture and fight for independence.',
        significance: 'Developed lifelong passion for Greek freedom'
      },
      {
        id: 'byron-switzerland',
        city: 'Geneva',
        country: 'Switzerland',
        coordinates: { lat: 46.2044, lng: 6.1432 },
        year: 1816,
        event: 'Villa Diodati',
        description: 'Famous summer with Shelley and Mary Godwin, ghost story contest led to "Frankenstein".',
        significance: 'Legendary gathering that produced Gothic masterpieces'
      },
      {
        id: 'byron-venice',
        city: 'Venice',
        country: 'Italy',
        coordinates: { lat: 45.4408, lng: 12.3155 },
        year: 1817,
        event: 'Italian Period',
        description: 'Lived in Venice, engaging in notorious love affairs and writing "Don Juan".',
        significance: 'Peak of his creative output and scandalous behavior'
      },
      {
        id: 'byron-ravenna',
        city: 'Ravenna',
        country: 'Italy',
        coordinates: { lat: 44.4184, lng: 12.2035 },
        year: 1820,
        event: 'Political Involvement',
        description: 'Became involved with Italian nationalist movements.',
        significance: 'Growing commitment to revolutionary causes'
      },
      {
        id: 'byron-greece2',
        city: 'Missolonghi',
        country: 'Greece',
        coordinates: { lat: 38.4300, lng: 21.4300 },
        year: 1824,
        event: 'Death',
        description: 'Died April 19 of fever while supporting Greek independence.',
        significance: 'Died a hero in the cause of Greek liberation'
      }
    ]
  },
  {
    id: 'mary-shelley',
    name: 'Mary Shelley',
    dates: '1797-1851',
    color: '#2F4F4F', // Dark slate gray
    summary: 'English novelist who wrote Frankenstein, daughter of feminist Mary Wollstonecraft.',
    locations: [
      {
        id: 'mary-london',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1797,
        event: 'Birth',
        description: 'Born Mary Wollstonecraft Godwin on August 30, 1797.',
        significance: 'Mother died days after her birth'
      },
      {
        id: 'mary-scotland',
        city: 'Dundee',
        country: 'Scotland',
        coordinates: { lat: 56.4620, lng: -2.9707 },
        year: 1812,
        event: 'Youth',
        description: 'Sent to Scotland for her health, lived with Baxter family.',
        significance: 'Formative years away from London'
      },
      {
        id: 'mary-paris',
        city: 'Paris',
        country: 'France',
        coordinates: { lat: 48.8566, lng: 2.3522 },
        year: 1814,
        event: 'Elopement',
        description: 'Eloped to France with Percy Bysshe Shelley.',
        significance: 'Beginning of scandalous relationship'
      },
      {
        id: 'mary-geneva',
        city: 'Geneva',
        country: 'Switzerland',
        coordinates: { lat: 46.2044, lng: 6.1432 },
        year: 1816,
        event: 'Frankenstein Conceived',
        description: 'Famous summer at Villa Diodati, ghost story competition led to Frankenstein.',
        significance: 'Created one of literature\'s most enduring Gothic novels'
      },
      {
        id: 'mary-bath',
        city: 'Bath',
        country: 'England',
        coordinates: { lat: 51.3758, lng: -2.3599 },
        year: 1816,
        event: 'Suicides',
        description: 'Percy\'s wife Harriet drowned herself; Mary and Percy married weeks later.',
        significance: 'Tragic circumstances surrounding their marriage'
      },
      {
        id: 'mary-marlow',
        city: 'Marlow',
        country: 'England',
        coordinates: { lat: 51.5719, lng: -0.7764 },
        year: 1817,
        event: 'Writing Frankenstein',
        description: 'Completed Frankenstein while living in Marlow.',
        significance: 'Finished her masterwork at age 20'
      },
      {
        id: 'mary-italy',
        city: 'Rome',
        country: 'Italy',
        coordinates: { lat: 41.9028, lng: 12.4964 },
        year: 1818,
        event: 'Italian Years',
        description: 'Moved to Italy with Percy, lived in various cities.',
        significance: 'Period marked by child deaths and literary creation'
      },
      {
        id: 'mary-pisa',
        city: 'Pisa',
        country: 'Italy',
        coordinates: { lat: 43.7228, lng: 10.4017 },
        year: 1821,
        event: 'Social Circle',
        description: 'Part of expatriate circle including Byron.',
        significance: 'Continued literary pursuits amid personal tragedy'
      },
      {
        id: 'mary-lerici',
        city: 'Lerici',
        country: 'Italy',
        coordinates: { lat: 44.0758, lng: 9.9109 },
        year: 1822,
        event: 'Percy\'s Death',
        description: 'Percy drowned in sailing accident off the coast.',
        significance: 'Widowed at 24, returned to England'
      },
      {
        id: 'mary-london-late',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1823,
        event: 'Later Life',
        description: 'Returned to England, continued writing and editing Percy\'s work.',
        significance: 'Maintained literary career and preserved husband\'s legacy'
      }
    ]
  },
  {
    id: 'percy-shelley',
    name: 'Percy Bysshe Shelley',
    dates: '1792-1822',
    color: '#556B2F', // Dark olive green
    summary: 'Major English Romantic poet, radical thinker, and political activist.',
    locations: [
      {
        id: 'percy-sussex',
        city: 'Horsham, Sussex',
        country: 'England',
        coordinates: { lat: 51.0628, lng: -0.3258 },
        year: 1792,
        event: 'Birth',
        description: 'Born August 4, 1792, to wealthy aristocratic family.',
        significance: 'Born into privilege he would later rebel against'
      },
      {
        id: 'percy-oxford',
        city: 'Oxford',
        country: 'England',
        coordinates: { lat: 51.7520, lng: -1.2577 },
        year: 1810,
        event: 'University',
        description: 'Attended Oxford University, expelled for atheistic pamphlet.',
        significance: 'Established reputation as radical thinker'
      },
      {
        id: 'percy-edinburgh',
        city: 'Edinburgh',
        country: 'Scotland',
        coordinates: { lat: 55.9533, lng: -3.1883 },
        year: 1811,
        event: 'First Marriage',
        description: 'Eloped with 16-year-old Harriet Westbrook.',
        significance: 'First scandalous relationship'
      },
      {
        id: 'percy-dublin',
        city: 'Dublin',
        country: 'Ireland',
        coordinates: { lat: 53.3498, lng: -6.2603 },
        year: 1812,
        event: 'Political Activity',
        description: 'Visited Ireland to support Catholic emancipation and home rule.',
        significance: 'Active political radical supporting Irish independence'
      },
      {
        id: 'percy-wales',
        city: 'Lynmouth, Devon',
        country: 'England',
        coordinates: { lat: 51.2297, lng: -3.8332 },
        year: 1812,
        event: 'Retreat',
        description: 'Retreated to Wales and Devon, writing political poetry.',
        significance: 'Period of intense poetic and political writing'
      },
      {
        id: 'percy-london',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1814,
        event: 'Meets Mary',
        description: 'Met Mary Godwin at her father\'s house, began affair.',
        significance: 'Meeting that would define both their lives'
      },
      {
        id: 'percy-geneva',
        city: 'Geneva',
        country: 'Switzerland',
        coordinates: { lat: 46.2044, lng: 6.1432 },
        year: 1816,
        event: 'Byron Summer',
        description: 'Famous summer with Byron, ghost stories, and intellectual discourse.',
        significance: 'Peak of Romantic circle collaboration'
      },
      {
        id: 'percy-venice',
        city: 'Venice',
        country: 'Italy',
        coordinates: { lat: 45.4408, lng: 12.3155 },
        year: 1818,
        event: 'Italian Exile',
        description: 'Moved to Italy permanently, visiting Byron in Venice.',
        significance: 'Self-imposed exile from English society'
      },
      {
        id: 'percy-rome',
        city: 'Rome',
        country: 'Italy',
        coordinates: { lat: 41.9028, lng: 12.4964 },
        year: 1819,
        event: 'Major Works',
        description: 'Wrote "Prometheus Unbound" and "Ode to the West Wind".',
        significance: 'Period of greatest poetic achievement'
      },
      {
        id: 'percy-pisa',
        city: 'Pisa',
        country: 'Italy',
        coordinates: { lat: 43.7228, lng: 10.4017 },
        year: 1820,
        event: 'Pisan Circle',
        description: 'Established literary circle in Pisa with Byron and others.',
        significance: 'Final creative period'
      },
      {
        id: 'percy-death',
        city: 'Gulf of La Spezia',
        country: 'Italy',
        coordinates: { lat: 44.1023, lng: 9.8248 },
        year: 1822,
        event: 'Death',
        description: 'Drowned in sailing accident on July 8, body cremated on beach.',
        significance: 'Romantic death befitting a Romantic poet'
      }
    ]
  },
  {
    id: 'coleridge',
    name: 'Samuel Taylor Coleridge',
    dates: '1772-1834',
    color: '#191970', // Midnight blue
    summary: 'English poet, critic, and philosopher, co-founder of the Romantic movement.',
    locations: [
      {
        id: 'coleridge-devon',
        city: 'Ottery St Mary, Devon',
        country: 'England',
        coordinates: { lat: 50.7493, lng: -3.2830 },
        year: 1772,
        event: 'Birth',
        description: 'Born October 21, 1772, youngest of ten children.',
        significance: 'Birth of major Romantic poet and philosopher'
      },
      {
        id: 'coleridge-cambridge',
        city: 'Cambridge',
        country: 'England',
        coordinates: { lat: 52.2053, lng: 0.1218 },
        year: 1791,
        event: 'University',
        description: 'Attended Jesus College, Cambridge, left without degree.',
        significance: 'Intellectual development and early literary efforts'
      },
      {
        id: 'coleridge-bristol',
        city: 'Bristol',
        country: 'England',
        coordinates: { lat: 51.4545, lng: -2.5879 },
        year: 1795,
        event: 'Meets Wordsworth',
        description: 'Met William Wordsworth, beginning crucial friendship.',
        significance: 'Partnership that launched Romantic movement'
      },
      {
        id: 'coleridge-somerset',
        city: 'Nether Stowey, Somerset',
        country: 'England',
        coordinates: { lat: 51.1561, lng: -3.1632 },
        year: 1797,
        event: 'Lyrical Ballads',
        description: 'Lived near Wordsworth, collaborated on "Lyrical Ballads" (1798).',
        significance: 'Created manifesto of Romantic poetry'
      },
      {
        id: 'coleridge-germany',
        city: 'Göttingen',
        country: 'Germany',
        coordinates: { lat: 51.5413, lng: 9.9158 },
        year: 1798,
        event: 'German Philosophy',
        description: 'Studied German philosophy and language.',
        significance: 'Introduced German idealism to English thought'
      },
      {
        id: 'coleridge-lakes',
        city: 'Keswick, Lake District',
        country: 'England',
        coordinates: { lat: 54.6000, lng: -3.1333 },
        year: 1800,
        event: 'Lake Poets',
        description: 'Moved to Lake District near Wordsworth.',
        significance: 'Peak creative period, wrote "Dejection: An Ode"'
      },
      {
        id: 'coleridge-malta',
        city: 'Valletta',
        country: 'Malta',
        coordinates: { lat: 35.8989, lng: 14.5146 },
        year: 1804,
        event: 'Mediterranean Sojourn',
        description: 'Traveled to Malta for health, worked as secretary.',
        significance: 'Attempt to escape opium addiction and restore health'
      },
      {
        id: 'coleridge-london',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1816,
        event: 'Later Years',
        description: 'Settled in Highgate, gave famous lectures on Shakespeare.',
        significance: 'Established reputation as literary critic and philosopher'
      },
      {
        id: 'coleridge-highgate',
        city: 'Highgate, London',
        country: 'England',
        coordinates: { lat: 51.5710, lng: -0.1469 },
        year: 1834,
        event: 'Death',
        description: 'Died July 25, 1834, after years of opium addiction.',
        significance: 'End of one of Romanticism\'s greatest minds'
      }
    ]
  },
  {
    id: 'keats',
    name: 'John Keats',
    dates: '1795-1821',
    color: '#8B4513', // Saddle brown
    summary: 'English Romantic poet, one of the greatest despite his short life.',
    locations: [
      {
        id: 'keats-london',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1795,
        event: 'Birth',
        description: 'Born October 31, 1795, in Moorgate, London.',
        significance: 'Birth of major Romantic poet'
      },
      {
        id: 'keats-enfield',
        city: 'Enfield',
        country: 'England',
        coordinates: { lat: 51.6523, lng: -0.0808 },
        year: 1803,
        event: 'Education',
        description: 'Attended Clarke\'s School where he discovered poetry.',
        significance: 'Introduction to classical literature and poetry'
      },
      {
        id: 'keats-edmonton',
        city: 'Edmonton',
        country: 'England',
        coordinates: { lat: 51.6132, lng: -0.0660 },
        year: 1811,
        event: 'Medical Training',
        description: 'Apprenticed to surgeon-apothecary.',
        significance: 'Medical training he would abandon for poetry'
      },
      {
        id: 'keats-guys',
        city: 'London (Guy\'s Hospital)',
        country: 'England',
        coordinates: { lat: 51.5033, lng: -0.0865 },
        year: 1815,
        event: 'Medical Studies',
        description: 'Studied at Guy\'s Hospital, became licensed apothecary.',
        significance: 'Completed medical training but chose poetry'
      },
      {
        id: 'keats-hampstead',
        city: 'Hampstead, London',
        country: 'England',
        coordinates: { lat: 51.5556, lng: -0.1778 },
        year: 1818,
        event: 'Major Poems',
        description: 'Lived in Hampstead, wrote his greatest poems including the Odes.',
        significance: 'Most productive period, created immortal verses'
      },
      {
        id: 'keats-scotland',
        city: 'Scottish Highlands',
        country: 'Scotland',
        coordinates: { lat: 57.0000, lng: -4.0000 },
        year: 1818,
        event: 'Walking Tour',
        description: 'Walking tour of Scotland with friend Charles Brown.',
        significance: 'Contracted tuberculosis during this journey'
      },
      {
        id: 'keats-winchester',
        city: 'Winchester',
        country: 'England',
        coordinates: { lat: 51.0632, lng: -1.3080 },
        year: 1819,
        event: 'To Autumn',
        description: 'Wrote "To Autumn" and revised "The Eve of St. Agnes".',
        significance: 'Final burst of creative genius'
      },
      {
        id: 'keats-wentworth',
        city: 'Wentworth Place, Hampstead',
        country: 'England',
        coordinates: { lat: 51.5556, lng: -0.1778 },
        year: 1820,
        event: 'Illness',
        description: 'Suffered hemorrhage, diagnosed with tuberculosis.',
        significance: 'Knew he was dying, wrote poignant final letters'
      },
      {
        id: 'keats-rome',
        city: 'Rome',
        country: 'Italy',
        coordinates: { lat: 41.9028, lng: 12.4964 },
        year: 1820,
        event: 'Final Journey',
        description: 'Traveled to Italy hoping the climate would help his health.',
        significance: 'Last desperate attempt to recover'
      },
      {
        id: 'keats-death',
        city: 'Rome',
        country: 'Italy',
        coordinates: { lat: 41.9028, lng: 12.4964 },
        year: 1821,
        event: 'Death',
        description: 'Died February 23, 1821, at age 25, buried in Protestant Cemetery.',
        significance: 'Tragically young death of extraordinary talent'
      }
    ]
  },
  {
    id: 'blake',
    name: 'William Blake',
    dates: '1757-1827',
    color: '#8B008B', // Dark magenta
    summary: 'English poet, painter, and printmaker, now considered a seminal figure of Romantic Age.',
    locations: [
      {
        id: 'blake-london',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1757,
        event: 'Birth',
        description: 'Born November 28, 1757, in Soho, London.',
        significance: 'Born into modest family, showed artistic talent early'
      },
      {
        id: 'blake-westminster',
        city: 'Westminster Abbey, London',
        country: 'England',
        coordinates: { lat: 51.4994, lng: -0.1273 },
        year: 1772,
        event: 'Apprenticeship',
        description: 'Apprenticed to engraver James Basire, drew monuments in Westminster Abbey.',
        significance: 'Gothic architecture influenced his visionary art'
      },
      {
        id: 'blake-royal',
        city: 'Royal Academy, London',
        country: 'England',
        coordinates: { lat: 51.5089, lng: -0.1395 },
        year: 1779,
        event: 'Artistic Training',
        description: 'Studied at Royal Academy Schools.',
        significance: 'Formal artistic education'
      },
      {
        id: 'blake-poland-st',
        city: 'Poland Street, London',
        country: 'England',
        coordinates: { lat: 51.5147, lng: -0.1380 },
        year: 1784,
        event: 'Print Shop',
        description: 'Opened print shop with partner James Parker.',
        significance: 'Began career as independent artist-craftsman'
      },
      {
        id: 'blake-lambeth',
        city: 'Lambeth, London',
        country: 'England',
        coordinates: { lat: 51.5013, lng: -0.1173 },
        year: 1790,
        event: 'Illuminated Books',
        description: 'Developed unique method of "illuminated printing", created Songs of Innocence.',
        significance: 'Revolutionary artistic innovation combining text and image'
      },
      {
        id: 'blake-felpham',
        city: 'Felpham, Sussex',
        country: 'England',
        coordinates: { lat: 50.7897, lng: -0.6607 },
        year: 1800,
        event: 'Coastal Retreat',
        description: 'Moved to seaside cottage, worked for patron William Hayley.',
        significance: 'Three years away from London, mystical visions intensified'
      },
      {
        id: 'blake-treason',
        city: 'Chichester',
        country: 'England',
        coordinates: { lat: 50.8376, lng: -0.7749 },
        year: 1803,
        event: 'Trial',
        description: 'Tried for sedition after altercation with soldier, acquitted.',
        significance: 'Dangerous brush with law during wartime'
      },
      {
        id: 'blake-soho',
        city: 'Soho, London',
        country: 'England',
        coordinates: { lat: 51.5136, lng: -0.1358 },
        year: 1803,
        event: 'Return to London',
        description: 'Returned to London, continued creating visionary works in relative obscurity.',
        significance: 'Final creative period, largely unrecognized'
      },
      {
        id: 'blake-fountain',
        city: 'Fountain Court, London',
        country: 'England',
        coordinates: { lat: 51.5104, lng: -0.1066 },
        year: 1821,
        event: 'Final Home',
        description: 'Moved to rooms above bakers shop, discovered by younger artists.',
        significance: 'Late recognition by new generation'
      },
      {
        id: 'blake-death',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1827,
        event: 'Death',
        description: 'Died August 12, 1827, singing hymns on his deathbed.',
        significance: 'Died in poverty, later recognized as visionary genius'
      }
    ]
  },
  {
    id: 'stoker',
    name: 'Bram Stoker',
    dates: '1847-1912',
    color: '#800020', // Burgundy
    summary: 'Irish author best known for his Gothic horror novel Dracula.',
    locations: [
      {
        id: 'stoker-dublin',
        city: 'Dublin',
        country: 'Ireland',
        coordinates: { lat: 53.3498, lng: -6.2603 },
        year: 1847,
        event: 'Birth',
        description: 'Born November 8, 1847, in Clontarf, Dublin.',
        significance: 'Birth of creator of Dracula'
      },
      {
        id: 'stoker-trinity',
        city: 'Trinity College Dublin',
        country: 'Ireland',
        coordinates: { lat: 53.3438, lng: -6.2546 },
        year: 1864,
        event: 'University',
        description: 'Studied mathematics at Trinity College, excelled in athletics.',
        significance: 'Academic achievement despite childhood illness'
      },
      {
        id: 'stoker-civil',
        city: 'Dublin Castle',
        country: 'Ireland',
        coordinates: { lat: 53.3429, lng: -6.2674 },
        year: 1870,
        event: 'Civil Service',
        description: 'Worked as civil servant while writing theater criticism.',
        significance: 'Developed love of theater'
      },
      {
        id: 'stoker-london',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1878,
        event: 'Lyceum Theatre',
        description: 'Became manager of Lyceum Theatre for actor Henry Irving.',
        significance: 'Career change that brought him to Gothic London'
      },
      {
        id: 'stoker-whitby',
        city: 'Whitby',
        country: 'England',
        coordinates: { lat: 54.4858, lng: -0.6206 },
        year: 1890,
        event: 'Dracula Research',
        description: 'Visited Whitby, inspired by coastal town for Dracula\'s arrival in England.',
        significance: 'Key setting and inspiration for Dracula'
      },
      {
        id: 'stoker-cruden',
        city: 'Cruden Bay',
        country: 'Scotland',
        coordinates: { lat: 57.4167, lng: -1.8333 },
        year: 1893,
        event: 'Writing Retreat',
        description: 'Summered in Cruden Bay, wrote much of Dracula here.',
        significance: 'Remote Scottish coast provided writing inspiration'
      },
      {
        id: 'stoker-transylvania',
        city: 'Transylvania (researched)',
        country: 'Romania',
        coordinates: { lat: 46.0000, lng: 25.0000 },
        year: 1896,
        event: 'Research Only',
        description: 'Never visited Transylvania but extensively researched it at British Museum.',
        significance: 'Created vivid setting entirely from research'
      },
      {
        id: 'stoker-publication',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1897,
        event: 'Dracula Published',
        description: 'Published Dracula to mixed reviews but lasting impact.',
        significance: 'Created archetypal vampire that defined genre'
      },
      {
        id: 'stoker-death',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1912,
        event: 'Death',
        description: 'Died April 20, 1912, death certificate listed cause as exhaustion.',
        significance: 'Died not knowing Dracula would become immortal'
      }
    ]
  },
  {
    id: 'irving',
    name: 'Washington Irving',
    dates: '1783-1859',
    color: '#654321', // Dark brown
    summary: 'American author, essayist, and historian of the early 19th century.',
    locations: [
      {
        id: 'irving-nyc',
        city: 'New York City',
        country: 'USA',
        coordinates: { lat: 40.7128, lng: -74.0060 },
        year: 1783,
        event: 'Birth',
        description: 'Born April 3, 1783, in Manhattan, youngest of 11 children.',
        significance: 'Birth of first American literary celebrity'
      },
      {
        id: 'irving-hudson',
        city: 'Hudson Valley',
        country: 'USA',
        coordinates: { lat: 41.7000, lng: -73.9200 },
        year: 1798,
        event: 'Early Explorations',
        description: 'Explored Hudson Valley, fascinated by Dutch colonial history.',
        significance: 'Region that inspired Rip Van Winkle and Sleepy Hollow'
      },
      {
        id: 'irving-europe1',
        city: 'Bordeaux',
        country: 'France',
        coordinates: { lat: 44.8378, lng: -0.5792 },
        year: 1804,
        event: 'Grand Tour',
        description: 'Traveled through France, Italy for health and education.',
        significance: 'First European journey shaping cosmopolitan perspective'
      },
      {
        id: 'irving-liverpool',
        city: 'Liverpool',
        country: 'England',
        coordinates: { lat: 53.4084, lng: -2.9916 },
        year: 1815,
        event: 'Business Failure',
        description: 'Managed family business which failed, turned to writing full-time.',
        significance: 'Forced to make living as writer'
      },
      {
        id: 'irving-london',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1818,
        event: 'The Sketch Book',
        description: 'Published The Sketch Book containing "Rip Van Winkle" and "Sleepy Hollow".',
        significance: 'Achieved international literary fame'
      },
      {
        id: 'irving-walter',
        city: 'Abbotsford, Scotland',
        country: 'Scotland',
        coordinates: { lat: 55.5972, lng: -2.7819 },
        year: 1817,
        event: 'Literary Friendship',
        description: 'Visited Sir Walter Scott, began important friendship.',
        significance: 'Connection with major Romantic writer'
      },
      {
        id: 'irving-spain',
        city: 'Granada',
        country: 'Spain',
        coordinates: { lat: 37.1773, lng: -3.5986 },
        year: 1829,
        event: 'Alhambra',
        description: 'Lived in Alhambra palace, wrote Tales of the Alhambra.',
        significance: 'Romantic fascination with Moorish Spain'
      },
      {
        id: 'irving-madrid',
        city: 'Madrid',
        country: 'Spain',
        coordinates: { lat: 40.4168, lng: -3.7038 },
        year: 1842,
        event: 'US Minister',
        description: 'Served as US Minister to Spain.',
        significance: 'Diplomatic career alongside literary pursuits'
      },
      {
        id: 'irving-sunnyside',
        city: 'Tarrytown, NY',
        country: 'USA',
        coordinates: { lat: 41.0760, lng: -73.8587 },
        year: 1835,
        event: 'Sunnyside',
        description: 'Purchased and renovated Sunnyside cottage on Hudson River.',
        significance: 'Final home in landscape he immortalized'
      },
      {
        id: 'irving-death',
        city: 'Tarrytown, NY',
        country: 'USA',
        coordinates: { lat: 41.0760, lng: -73.8587 },
        year: 1859,
        event: 'Death',
        description: 'Died November 28, 1859, at Sunnyside.',
        significance: 'Died as America\'s most beloved author'
      }
    ]
  },
  {
    id: 'radcliffe',
    name: 'Ann Radcliffe',
    dates: '1764-1823',
    color: '#4B0150', // Dark purple
    summary: 'Pioneer of Gothic fiction, her works popularized the genre.',
    locations: [
      {
        id: 'radcliffe-london',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1764,
        event: 'Birth',
        description: 'Born July 9, 1764, as Ann Ward in Holborn, London.',
        significance: 'Birth of Gothic fiction pioneer'
      },
      {
        id: 'radcliffe-bath',
        city: 'Bath',
        country: 'England',
        coordinates: { lat: 51.3758, lng: -2.3599 },
        year: 1772,
        event: 'Childhood',
        description: 'Spent formative years in fashionable spa town of Bath.',
        significance: 'Exposed to refined society and culture'
      },
      {
        id: 'radcliffe-marriage',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1787,
        event: 'Marriage',
        description: 'Married William Radcliffe, journalist and law student.',
        significance: 'Supportive marriage enabled writing career'
      },
      {
        id: 'radcliffe-writing',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1789,
        event: 'First Novel',
        description: 'Published The Castles of Athlin and Dunbayne.',
        significance: 'Beginning of Gothic writing career'
      },
      {
        id: 'radcliffe-udolpho',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1794,
        event: 'The Mysteries of Udolpho',
        description: 'Published her masterpiece, became bestselling sensation.',
        significance: 'Defined Gothic romance for generation'
      },
      {
        id: 'radcliffe-germany',
        city: 'German States',
        country: 'Germany',
        coordinates: { lat: 51.1657, lng: 10.4515 },
        year: 1794,
        event: 'Continental Tour',
        description: 'Traveled through Holland and Germany, documented in travel writing.',
        significance: 'One of few journeys, rare for woman author of era'
      },
      {
        id: 'radcliffe-lakes',
        city: 'Lake District',
        country: 'England',
        coordinates: { lat: 54.4500, lng: -3.1000 },
        year: 1795,
        event: 'Lake Tour',
        description: 'Toured English Lake District, inspired by sublime landscapes.',
        significance: 'Romantic scenery influenced Gothic settings'
      },
      {
        id: 'radcliffe-italian',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1797,
        event: 'The Italian',
        description: 'Published The Italian, her last published novel in lifetime.',
        significance: 'Refined Gothic formula to perfection'
      },
      {
        id: 'radcliffe-recluse',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1797,
        event: 'Retirement',
        description: 'Withdrew from public life at height of fame, age 33.',
        significance: 'Mysterious retirement fueled speculation'
      },
      {
        id: 'radcliffe-death',
        city: 'London',
        country: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        year: 1823,
        event: 'Death',
        description: 'Died February 7, 1823, from respiratory illness.',
        significance: 'Death revealed private life of legendary author'
      }
    ]
  },
  {
    id: 'lovecraft',
    name: 'H.P. Lovecraft',
    dates: '1890-1937',
    color: '#1B4D5C', // Deep teal
    summary: 'American writer of weird fiction and horror, creator of the Cthulhu Mythos.',
    locations: [
      {
        id: 'lovecraft-providence-birth',
        city: 'Providence',
        country: 'USA',
        coordinates: { lat: 41.8240, lng: -71.4128 },
        year: 1890,
        event: 'Birth',
        description: 'Born August 20, 1890, at 194 Angell Street to Winfield Scott Lovecraft and Sarah Susan Phillips.',
        significance: 'Birth of master of cosmic horror fiction'
      },
      {
        id: 'lovecraft-providence-childhood',
        city: 'Providence',
        country: 'USA',
        coordinates: { lat: 41.8240, lng: -71.4128 },
        year: 1893,
        event: 'Early Tragedy',
        description: 'Father committed to Butler Hospital after mental breakdown, died there in 1898.',
        significance: 'Early trauma that influenced his dark writings'
      },
      {
        id: 'lovecraft-providence-youth',
        city: 'Providence',
        country: 'USA',
        coordinates: { lat: 41.8240, lng: -71.4128 },
        year: 1904,
        event: 'Nervous Breakdown',
        description: 'Suffered breakdown before graduating high school, became reclusive for years.',
        significance: 'Period of isolation that shaped his introspective horror style'
      },
      {
        id: 'lovecraft-providence-amateur',
        city: 'Providence',
        country: 'USA',
        coordinates: { lat: 41.8240, lng: -71.4128 },
        year: 1914,
        event: 'Literary Emergence',
        description: 'Joined United Amateur Press Association, began publishing poetry and essays.',
        significance: 'Beginning of literary career and correspondence with other writers'
      },
      {
        id: 'lovecraft-boston',
        city: 'Boston',
        country: 'USA',
        coordinates: { lat: 42.3601, lng: -71.0589 },
        year: 1921,
        event: 'Amateur Journalism Convention',
        description: 'Attended convention where he met Sonia Greene, his future wife.',
        significance: 'Met his future wife and expanded literary circle'
      },
      {
        id: 'lovecraft-nyc-marriage',
        city: 'New York City',
        country: 'USA',
        coordinates: { lat: 40.7128, lng: -74.0060 },
        year: 1924,
        event: 'Marriage and NYC',
        description: 'Married Sonia Greene and moved to Brooklyn, Red Hook neighborhood.',
        significance: 'Inspired "The Horror at Red Hook" and "He" from NYC experiences'
      },
      {
        id: 'lovecraft-brooklyn',
        city: 'Brooklyn',
        country: 'USA',
        coordinates: { lat: 40.6782, lng: -73.9442 },
        year: 1925,
        event: 'NYC Horror',
        description: 'Lived in poverty in Red Hook, developed xenophobic views, hated the city.',
        significance: 'Miserable period influenced his darkest cosmic horror themes'
      },
      {
        id: 'lovecraft-providence-return',
        city: 'Providence',
        country: 'USA',
        coordinates: { lat: 41.8240, lng: -71.4128 },
        year: 1926,
        event: 'Return Home',
        description: 'Returned to Providence after marriage difficulties, separated from Sonia.',
        significance: 'Most productive period began, wrote major works'
      },
      {
        id: 'lovecraft-providence-writing',
        city: 'Providence',
        country: 'USA',
        coordinates: { lat: 41.8240, lng: -71.4128 },
        year: 1928,
        event: 'Major Works',
        description: 'Wrote "The Call of Cthulhu" (1926), "At the Mountains of Madness" (1931), and other classics.',
        significance: 'Peak creative period establishing Cthulhu Mythos'
      },
      {
        id: 'lovecraft-quebec',
        city: 'Quebec City',
        country: 'Canada',
        coordinates: { lat: 46.8139, lng: -71.2080 },
        year: 1930,
        event: 'Antiquarian Tour',
        description: 'Visited Quebec, fascinated by colonial architecture and history.',
        significance: 'One of few trips outside New England, inspired "The Whisperer in Darkness"'
      },
      {
        id: 'lovecraft-charleston',
        city: 'Charleston',
        country: 'USA',
        coordinates: { lat: 32.7765, lng: -79.9311 },
        year: 1931,
        event: 'Southern Journey',
        description: 'Visited Charleston and St. Augustine, admired colonial architecture.',
        significance: 'Rare southern trip, appreciated historical atmosphere'
      },
      {
        id: 'lovecraft-providence-death',
        city: 'Providence',
        country: 'USA',
        coordinates: { lat: 41.8240, lng: -71.4128 },
        year: 1937,
        event: 'Death',
        description: 'Died March 15, 1937, of intestinal cancer at Jane Brown Memorial Hospital.',
        significance: 'Died in poverty and obscurity, achieved fame posthumously'
      }
    ]
  }
];

export interface UniqueLocation {
  coordinates: Coordinates;
  city: string;
  country: string;
  figures: {
    figureName: string;
    figureId: string;
    color: string;
    event: string;
    year: number;
    description: string;
  }[];
}

/**
 * Get unique locations across all figures (for map markers)
 */
export const getAllUniqueLocations = (): UniqueLocation[] => {
  const locationMap = new Map<string, UniqueLocation>();

  literaryFigures.forEach(figure => {
    figure.locations.forEach(location => {
      const key = `${location.coordinates.lat},${location.coordinates.lng}`;
      if (!locationMap.has(key)) {
        locationMap.set(key, {
          coordinates: location.coordinates,
          city: location.city,
          country: location.country,
          figures: []
        });
      }
      locationMap.get(key)!.figures.push({
        figureName: figure.name,
        figureId: figure.id,
        color: figure.color,
        event: location.event,
        year: location.year,
        description: location.description
      });
    });
  });

  return Array.from(locationMap.values());
};
