export const ProductQuery = `
    {
      products(first: 4) {
        edges {
          node {
            id
            title
            handle
            description
            category {
              name
            }
            images(first: 1) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
          }
        }
      }
    }
  `;

export const AllProductQuery = `{
    products(first: 20) {
        edges {
          node {
            id
            title
            handle
            description
            category {
              name
            }
            images(first: 1) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
          }
        }
      }
}`;

export const ProductDetailQuery = `
    query ProductByHandle($handle: String!) {
      product(handle: $handle) {
        id
        title
        description
        images(first: 5) {
          edges {
            node {
              url
              altText
            }
          }
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
      }
    }
  `;