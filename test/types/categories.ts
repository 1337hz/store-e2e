export type CategorySlug =
    | 'books'
    | 'computers'
    | 'electronics'
    | 'apparel-shoes'
    | 'digital-downloads'
    | 'jewelry'
    | 'gift-cards';

export type SubcategoryByCategory = {
    computers: 'desktops' | 'notebooks' | 'accessories';
    electronics: 'camera-photo' | 'cell-phones';

    books: never;
    'apparel-shoes': never;
    'digital-downloads': never;
    jewelry: never;
    'gift-cards': never;
};

export type SubcategorySlug<C extends CategorySlug> = SubcategoryByCategory[C];
