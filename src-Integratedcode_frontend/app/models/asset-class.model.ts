// export interface AssetClass {
//   id: number;
//   className: string;
//   subClassName: string;
//   description: string;
//   risk: string;
//   investmentHorizon: string;
//   subAssetDescription: string;
// }


export interface AssetClass {
  id?: number | null;
  className: string;
  subClassName: string;
  risk: string;
  description?: string;
  investmentHorizon?: string;
  subAssetDescription?: string;
}
