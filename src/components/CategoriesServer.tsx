import CategoriesClient from "./CategoriesClient";

export default function CategoriesServer({ categoriesData }: { categoriesData: any }) {
  const allCategories = categoriesData.categories ?? [];

  const TYPE_ORDER_TYPE_PARENTS = ["Necklaces", "Earrings", "Bracelets", "Rings"];
  const TYPE_ORDER_NECKLACE_CHILDREN = ["Pendant", "Choker", "Lariat", "Chandelier", "Chain"];
  const TYPE_ORDER_BRACELET_CHILDREN = ["Mini", "Medium", "Chunky"];
   const TYPE_ORDER_COLORS = ["White", "Translucent", "Silver", "Black", "Red", "Blue", "Green", "Orange", "Purple", "Pink"];

  const typeParents = allCategories.filter((cat: any) =>
    !cat.parentCategory?.id &&
    cat.name !== "All Products" &&
    cat.name !== "Color"
  )
  .sort((a: any, b: any) => {
    const orderA = TYPE_ORDER_TYPE_PARENTS.indexOf(a.name);
    const orderB = TYPE_ORDER_TYPE_PARENTS.indexOf(b.name);
    // Unknown categories go to the end, in their original order
    return (orderA === -1 ? 999 : orderA) - (orderB === -1 ? 999 : orderB);
  });

  // Find Necklaces and Bracelets IDs dynamically (with 's' at the end!)
  const necklaceCategory = allCategories.find((cat: any) => cat.name === "Necklaces"); // Fixed!
  const braceletCategory = allCategories.find((cat: any) => cat.name === "Bracelets"); // Fixed!

  // Children of Necklaces
  const necklaceChildren = allCategories.filter((cat: any) =>
    cat.parentCategory?.id === necklaceCategory?.id
  ).sort((a: any, b: any) => {
    const orderA = TYPE_ORDER_NECKLACE_CHILDREN.indexOf(a.name);
    const orderB = TYPE_ORDER_NECKLACE_CHILDREN.indexOf(b.name);
    // Unknown categories go to the end, in their original order
    return (orderA === -1 ? 999 : orderA) - (orderB === -1 ? 999 : orderB);
  });

  // Children of Bracelets
  const braceletChildren = allCategories.filter((cat: any) =>
    cat.parentCategory?.id === braceletCategory?.id
  ).sort((a: any, b: any) => {
    const orderA = TYPE_ORDER_BRACELET_CHILDREN.indexOf(a.name);
    const orderB = TYPE_ORDER_BRACELET_CHILDREN.indexOf(b.name);
    // Unknown categories go to the end, in their original order
    return (orderA === -1 ? 999 : orderA) - (orderB === -1 ? 999 : orderB);
  });

  // Find Color category ID dynamically
  const colorCategory = allCategories.find((cat: any) => cat.name === "Color");
  const colorId = colorCategory?.id;

  // Colors (children of Color)
  const colors = allCategories.filter((cat: any) =>
    cat.parentCategory?.id === colorId
  ).sort((a: any, b: any) => {
    const orderA = TYPE_ORDER_COLORS.indexOf(a.name);
    const orderB = TYPE_ORDER_COLORS.indexOf(b.name);
    // Unknown categories go to the end, in their original order
    return (orderA === -1 ? 999 : orderA) - (orderB === -1 ? 999 : orderB);
  });
  
  return (
    <CategoriesClient 
      typeParents={typeParents}
      necklaceChildren={necklaceChildren}
      braceletChildren={braceletChildren}
      colors={colors}
    />
  );
}