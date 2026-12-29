// category;                // keys in data = copied from the api res. in the browser..
// description;
// id;
// image;
// price;
// rating;
// title;

// - Interface: blueprint of the data = keys must be same

export interface Product {
  id: number;
  title: string;
  category: string;
  image: string;
  price: number;
  description: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface ApiResponseProduct {   // Pagination terms:
  data?: [];
  total: number;
  skip: number;
}

// done each time during api call
// or..
// while passing props

// define types and make interfaces