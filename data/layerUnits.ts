export type LayerType = 'base' | 'mid' | 'insulation' | 'shell' | 'accessory';
export type Phase = 'active' | 'rest';

export interface LayerUnit {
  id: string;
  name: string;
  warmth_lv: number;
  wind_block_lv: number;
  waterproof_lv: number;
  breathability_lv: number;
  type: LayerType;
  phase: Phase;
}

export const layerUnits: LayerUnit[] = [
  // Base layers
  {
    id: 'base-1',
    name: 'ライトウェイトメリノベースレイヤー',
    warmth_lv: 1,
    wind_block_lv: 0,
    waterproof_lv: 0,
    breathability_lv: 4,
    type: 'base',
    phase: 'active',
  },
  {
    id: 'base-2',
    name: 'ミドルウェイト合成ベースレイヤー',
    warmth_lv: 2,
    wind_block_lv: 0,
    waterproof_lv: 0,
    breathability_lv: 3,
    type: 'base',
    phase: 'active',
  },
  {
    id: 'base-3',
    name: 'ヘビーウェイトウールベースレイヤー',
    warmth_lv: 3,
    wind_block_lv: 0,
    waterproof_lv: 0,
    breathability_lv: 2,
    type: 'base',
    phase: 'rest',
  },
  // Mid layers
  {
    id: 'mid-1',
    name: 'ライトフリースジャケット',
    warmth_lv: 2,
    wind_block_lv: 1,
    waterproof_lv: 0,
    breathability_lv: 4,
    type: 'mid',
    phase: 'active',
  },
  {
    id: 'mid-2',
    name: 'ミドルウェイトフリースプルオーバー',
    warmth_lv: 3,
    wind_block_lv: 1,
    waterproof_lv: 0,
    breathability_lv: 3,
    type: 'mid',
    phase: 'active',
  },
  {
    id: 'mid-3',
    name: 'ヘビーフリースフーディー',
    warmth_lv: 4,
    wind_block_lv: 2,
    waterproof_lv: 0,
    breathability_lv: 2,
    type: 'mid',
    phase: 'rest',
  },
  // Insulation layers
  {
    id: 'insulation-1',
    name: 'ライトダウンジャケット',
    warmth_lv: 3,
    wind_block_lv: 2,
    waterproof_lv: 0,
    breathability_lv: 2,
    type: 'insulation',
    phase: 'rest',
  },
  {
    id: 'insulation-2',
    name: 'ミドルウェイト合成パファー',
    warmth_lv: 4,
    wind_block_lv: 2,
    waterproof_lv: 0,
    breathability_lv: 3,
    type: 'insulation',
    phase: 'rest',
  },
  {
    id: 'insulation-3',
    name: 'ヘビーダウンパーカ',
    warmth_lv: 5,
    wind_block_lv: 3,
    waterproof_lv: 0,
    breathability_lv: 1,
    type: 'insulation',
    phase: 'rest',
  },
  // Shell layers
  {
    id: 'shell-1',
    name: 'ライトウェイトウィンドブレーカー',
    warmth_lv: 0,
    wind_block_lv: 3,
    waterproof_lv: 1,
    breathability_lv: 4,
    type: 'shell',
    phase: 'active',
  },
  {
    id: 'shell-2',
    name: 'ソフトシェルジャケット',
    warmth_lv: 1,
    wind_block_lv: 4,
    waterproof_lv: 2,
    breathability_lv: 3,
    type: 'shell',
    phase: 'active',
  },
  {
    id: 'shell-3',
    name: 'ハードシェルレインジャケット',
    warmth_lv: 0,
    wind_block_lv: 5,
    waterproof_lv: 5,
    breathability_lv: 2,
    type: 'shell',
    phase: 'active',
  },
  // Accessories
  {
    id: 'accessory-1',
    name: 'ライトビーニー',
    warmth_lv: 1,
    wind_block_lv: 0,
    waterproof_lv: 0,
    breathability_lv: 3,
    type: 'accessory',
    phase: 'rest',
  },
  {
    id: 'accessory-2',
    name: 'ネックゲイター',
    warmth_lv: 1,
    wind_block_lv: 1,
    waterproof_lv: 0,
    breathability_lv: 2,
    type: 'accessory',
    phase: 'active',
  },
  {
    id: 'accessory-3',
    name: '保温グローブ',
    warmth_lv: 2,
    wind_block_lv: 2,
    waterproof_lv: 1,
    breathability_lv: 2,
    type: 'accessory',
    phase: 'rest',
  },
];
