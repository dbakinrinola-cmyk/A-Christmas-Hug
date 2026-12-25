/**
 * =========================================================================
 * FAMILY CONFIGURATION — "A Christmas Hug for Grandpa"
 * =========================================================================
 * Holds all copy, memories, heartfelt messages, gift notes, and imagery
 * for the finished digital Christmas keepsake.
 */

export type IllustrationKind = 'star' | 'bell' | 'candle' | 'wreath' | 'mitten' | 'globe';

export interface GrandchildCard {
  id: string;
  name: string;
  subtitle: string;
  message: string;
  photoUrl: string;
  illustration: IllustrationKind;
}

export interface MemoryPhoto {
  id: string;
  title: string;
  caption: string;
  year: string;
  imageUrl: string;
}

export interface GiftSurprise {
  id: string;
  label: string;
  title: string;
  message: string;
  colorScheme: 'burgundy' | 'evergreen' | 'gold';
}

export interface FamilyConfig {
  grandfatherName: string;
  grandfatherFullName: string;
  signatureLine: string;
  envelopeTitle: string;
  envelopeSubtitle: string;
  heroTitle: string;
  heroSubtitle: string;
  letterSalutation: string;
  letterParagraphs: string[];
  letterClosing: string;
  hiddenWishTitle: string;
  hiddenWishMessage: string;
  prayerHeading: string;
  prayerParagraphs: string[];
  grandchildren: GrandchildCard[];
  memories: MemoryPhoto[];
  gifts: GiftSurprise[];
  finaleHeadline: string;
  finaleSubline: string;
}

export const HERO_TREE_IMAGE = '/src/assets/images/hero_christmas_tree_1798181322802.jpg';
export const ENVELOPE_BACKDROP_IMAGE = '/assets/aistudio/grandpa_christmas_room.jpg';
export const PRAYER_CROSS_IMAGE = '/src/assets/images/prayer_gold_cross_1798181325129.jpg';

export const DEFAULT_FAMILY_CONFIG: FamilyConfig = {
  grandfatherName: 'Grandpa',
  grandfatherFullName: 'Pastor Oluseyi Osho',
  signatureLine: 'Your Loving Grandchildren',
  envelopeTitle: 'To Our Dearest Grandpa',
  envelopeSubtitle: 'Pastor Oluseyi Osho · A little Christmas surprise, wrapped with all our love.',
  heroTitle: 'Merry Christmas, Dearest Grandpa!',
  heroSubtitle: 'In loving celebration of Pastor Oluseyi Osho — from the little hearts that love you more than words could ever express.',
  letterSalutation: 'Dear Grandpa,',
  letterParagraphs: [
    'Christmas is a beautiful reminder that the greatest gifts in life are not wrapped in colourful paper or placed beneath a Christmas tree. They are the people God blesses us with, the love we share, and the memories we create together.',
    'And Grandpa, you are one of our greatest gifts.',
    'Today, we want you to know how deeply we love and appreciate you. Thank you for being part of our story, for the place you hold in our family, and for the love, wisdom and memories that make you so special to us.',
    'You are more than our grandfather. You are a treasured part of our lives, a precious connection between generations, and someone whose presence makes our family story richer.',
    'As we celebrate Christmas, we pray that God fills your heart with extraordinary joy, grants you good health, surrounds you with peace, and blesses you with many more beautiful years.',
    "May you never doubt how much you mean to us. Even when we don't always say it, you are loved, cherished and appreciated beyond measure.",
    'If we could wrap up all our love and place it beneath the Christmas tree, it would be the biggest present in the whole world.',
    'Merry Christmas, Grandpa!',
  ],
  letterClosing: 'With all the hugs, kisses and love in our little hearts,',
  hiddenWishTitle: 'Our Quiet Christmas Wish For You',
  hiddenWishMessage:
    'May every morning of the coming year greet you with gentle peace, good health, warm laughter, and the quiet joy of knowing that your grandchildren carry your love in everything we do. We are endlessly proud to belong to your family.',
  prayerHeading: 'Our Christmas Prayer for You',
  prayerParagraphs: [
    'May the God who gave us the greatest gift of all fill your days with His goodness.',
    'May your home always be filled with laughter, your heart with peace, your body with strength, and your years with countless reasons to smile.',
    'May you continue to witness the beautiful fruits of your labour and enjoy the love of the generations that come after you.',
    'May the Lord preserve you, strengthen you and grant you many more Christmas celebrations surrounded by those who love you.',
    'We love you, Grandpa. Merry Christmas!',
  ],
  grandchildren: [
    {
      id: 'gc-1',
      name: 'With Endless Gratitude',
      subtitle: 'From our hearts to yours',
      message:
        'Thank you for your warm smile, your gentle wisdom, and for always making us feel so safe and treasured. We love you so much, Grandpa!',
      photoUrl: '',
      illustration: 'star',
    },
    {
      id: 'gc-2',
      name: 'With Laughter & Joy',
      subtitle: 'Our favorite memories',
      message:
        'Every time we think of Christmas, we think of your laughter and the joy you bring to our whole family. Wishing you the happiest holiday ever!',
      photoUrl: '',
      illustration: 'bell',
    },
    {
      id: 'gc-3',
      name: 'With Warmth & Hugs',
      subtitle: 'Close across the miles',
      message:
        'Sending you the biggest Christmas hug and a thousand kisses! May God bless you with good health and keep you smiling all year long.',
      photoUrl: '',
      illustration: 'candle',
    },
    {
      id: 'gc-4',
      name: 'With Love Always',
      subtitle: 'Generations blessed',
      message:
        'You are the very best Grandpa in the whole wide world. Thank you for being our hero, our storyteller, and our favorite gift!',
      photoUrl: '',
      illustration: 'wreath',
    },
  ],
  memories: [
    {
      id: 'mem-story-kids',
      title: 'By the Hearth Together',
      caption: 'Little hands holding presents and candy canes while sleigh bells glide past the snowy window.',
      year: 'Storybook Moment',
      imageUrl: '/assets/aistudio/storybook_kids_hearth.jpg',
    },
    {
      id: 'mem-story-friends',
      title: 'North Pole Friends',
      caption: 'Santa, Rudolph, our cheerful elf, and the snowman send their biggest holiday smiles to Grandpa!',
      year: 'Storybook Moment',
      imageUrl: '/assets/aistudio/storybook_santa_friends.jpg',
    },
    {
      id: 'mem-fireside',
      title: 'A Cozy Christmas Eve',
      caption: 'Snow falling outside, the hearth glowing warmly, and all of our love gathered right here with you.',
      year: 'Christmas Eve',
      imageUrl: '/assets/aistudio/grandpa_christmas_room.jpg',
    },
    {
      id: 'mem-1',
      title: 'Gathering Around the Table',
      caption: 'Every meal shared together becomes a cherished blessing woven into the story of our family.',
      year: 'Family Tradition',
      imageUrl: '/src/assets/images/memories_dinner_1798181325465.jpg',
    },
    {
      id: 'mem-2',
      title: 'Warmth by the Fireplace',
      caption: 'Every cozy winter evening becomes a lifelong treasure when our family is together.',
      year: 'Winter Evenings',
      imageUrl: '/src/assets/images/memories_hearth_1798181324963.jpg',
    },
    {
      id: 'mem-3',
      title: 'Heirlooms of Love',
      caption: 'Just like cherished ornaments, the stories you pass down shine brighter every year.',
      year: 'Generations',
      imageUrl: '/src/assets/images/memories_ornaments_1798181325046.jpg',
    },
  ],
  gifts: [
    {
      id: 'gift-1',
      label: 'Present One',
      title: 'A Basket of Gratitude',
      message:
        'Thank you for every prayer you have whispered for us, every sacrifice you made for our parents, and every moment of patience you have given our family.',
      colorScheme: 'burgundy',
    },
    {
      id: 'gift-2',
      label: 'Present Two',
      title: 'A Promise of Time',
      message:
        'This coming year, we promise more visits, more phone calls, more shared laughter, and more memories to add to our treasured family album.',
      colorScheme: 'evergreen',
    },
    {
      id: 'gift-3',
      label: 'Present Three',
      title: 'A Blessing of Joy',
      message:
        'May your tea always stay warm, your heart stay light, your strength be renewed every single day, and may God surround you with overflowing peace.',
      colorScheme: 'gold',
    },
  ],
  finaleHeadline: 'The Best Christmas Gift Is Having You, Grandpa.',
  finaleSubline: 'One family. Many beautiful memories. An endless amount of love.',
};

export const HUG_COUNT_STORAGE_KEY = 'christmas-hug-grandpa-hugs-v1';
