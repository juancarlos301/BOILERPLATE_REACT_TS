export type ExcersiceType = {
  _id: number;
  categories: {
    categoryName: string;
    subCategoryName: string;
  }[];
  name: string;
  createdAt: string;
  beginnerLevel: number;
  intermediateLevel: number;
  advancedLevel: number;
  beginnerWeight: number;
  intermediateWeight: number;
  advancedWeight: number;
  perTime: boolean;
  hasWeight: boolean;
  needMachine: boolean;
  type: "GYM" | "FUNCTIONAL";
};
