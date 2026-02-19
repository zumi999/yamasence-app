'use client';

import { useMemo, useState } from 'react';
import { layerUnits } from '@/data/layerUnits';

type Weather = 'sunny' | 'cloudy' | 'rain' | 'snow';
type ActivityLevel = 'low' | 'mid' | 'high';

interface CalculationResults {
  requiredWarmth: number;
  equippedWarmth: number;
  requiredWindBlock: number;
  equippedWindBlock: number;
  requiredWaterproof: number;
  equippedWaterproof: number;
  sweatIndex: number;
  sweatRiskLevel: string;
}

export default function Home() {
  const [temperature, setTemperature] = useState<number>(10);
  const [windSpeed, setWindSpeed] = useState<number>(5);
  const [humidity, setHumidity] = useState<number>(50);
  const [weather, setWeather] = useState<Weather>('cloudy');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>('mid');
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);

  // Calculate required warmth based on temperature
  const getTemperatureWarmth = (temp: number): number => {
    if (temp >= 20) return 0;
    if (temp >= 15) return 1;
    if (temp >= 10) return 2;
    if (temp >= 5) return 3;
    if (temp >= 0) return 4;
    if (temp >= -5) return 5;
    return 6;
  };

  // Calculate wind adjustment
  const getWindAdjustment = (wind: number): number => {
    if (wind <= 2) return 0;
    if (wind <= 5) return 1;
    if (wind <= 8) return 2;
    if (wind <= 12) return 3;
    return 4;
  };

  // Calculate weather adjustment
  const getWeatherAdjustment = (w: Weather): number => {
    switch (w) {
      case 'sunny': return -1;
      case 'cloudy': return 0;
      case 'rain': return 1;
      case 'snow': return 2;
    }
  };

  // Calculate activity adjustment
  const getActivityAdjustment = (activity: ActivityLevel): number => {
    switch (activity) {
      case 'low': return 0;
      case 'mid': return -1;
      case 'high': return -2;
    }
  };

  // Calculate required wind block level
  const getRequiredWindBlock = (wind: number): number => {
    if (wind <= 2) return 0;
    if (wind <= 5) return 2;
    if (wind <= 8) return 3;
    if (wind <= 12) return 4;
    return 5;
  };

  // Calculate required waterproof level
  const getRequiredWaterproof = (w: Weather): number => {
    if (w === 'rain' || w === 'snow') return 3;
    return 0;
  };

  // Calculate sweat index
  const calculateSweatIndex = (
    activity: ActivityLevel,
    temp: number,
    humidity: number,
    selectedLayerIds: string[]
  ): number => {
    // Activity level contribution
    const activityContribution = activity === 'low' ? 1 : activity === 'mid' ? 2 : 3;

    // Temperature bonus
    let tempBonus = 0;
    if (temp >= 15) tempBonus = 2;
    else if (temp >= 5) tempBonus = 1;

    // Humidity bonus
    let humidityBonus = 0;
    if (humidity >= 80) humidityBonus = 3;
    else if (humidity >= 60) humidityBonus = 2;
    else if (humidity >= 40) humidityBonus = 1;

    const baseSweatIndex = activityContribution + tempBonus + humidityBonus;

    // Get average breathability of selected active layers
    const selectedLayerObjects = layerUnits.filter(layer => 
      selectedLayerIds.includes(layer.id) && layer.phase === 'active'
    );

    if (selectedLayerObjects.length === 0) {
      return baseSweatIndex;
    }

    const avgBreathability = selectedLayerObjects.reduce(
      (sum, layer) => sum + layer.breathability_lv,
      0
    ) / selectedLayerObjects.length;

    return baseSweatIndex - avgBreathability;
  };

  // Classify sweat risk based on floored score
  const getSweatRiskLabel = (score: number): string => {
    const floored = Math.floor(score);
    if (floored <= 0) return '快適';
    if (floored === 1) return 'やや蒸し暑い';
    if (floored === 2) return '発汗注意';
    return '高リスク';
  };

  // Calculate all results
  const results: CalculationResults = useMemo(() => {
    const tempWarmth = getTemperatureWarmth(temperature);
    const windAdj = getWindAdjustment(windSpeed);
    const weatherAdj = getWeatherAdjustment(weather);
    const activityAdj = getActivityAdjustment(activityLevel);

    const requiredWarmth = tempWarmth + windAdj + weatherAdj + activityAdj;
    const requiredWindBlock = getRequiredWindBlock(windSpeed);
    const requiredWaterproof = getRequiredWaterproof(weather);

    // Calculate equipped values from selected layers
    const selectedLayerObjects = layerUnits.filter(layer => 
      selectedLayers.includes(layer.id)
    );

    const equippedWarmth = selectedLayerObjects.reduce(
      (sum, layer) => sum + layer.warmth_lv,
      0
    );

    const equippedWindBlock = selectedLayerObjects.length > 0
      ? Math.max(...selectedLayerObjects.map(layer => layer.wind_block_lv))
      : 0;

    const equippedWaterproof = selectedLayerObjects.length > 0
      ? Math.max(...selectedLayerObjects.map(layer => layer.waterproof_lv))
      : 0;

    const sweatIndex = calculateSweatIndex(
      activityLevel,
      temperature,
      humidity,
      selectedLayers
    );

    const sweatRiskLevel = getSweatRiskLabel(sweatIndex);

    return {
      requiredWarmth,
      equippedWarmth,
      requiredWindBlock,
      equippedWindBlock,
      requiredWaterproof,
      equippedWaterproof,
      sweatIndex,
      sweatRiskLevel,
    };
  }, [temperature, windSpeed, humidity, weather, activityLevel, selectedLayers]);

  const toggleLayer = (layerId: string) => {
    setSelectedLayers(prev =>
      prev.includes(layerId)
        ? prev.filter(id => id !== layerId)
        : [...prev, layerId]
    );
  };

  const getStatusColor = (required: number, equipped: number): string => {
    if (equipped >= required) return 'text-primary-600 font-semibold';
    if (equipped >= required - 1) return 'text-accent-500 font-semibold';
    return 'text-red-600 font-semibold';
  };

  const getSweatRiskColor = (risk: string): string => {
    switch (risk) {
      case '快適': return 'text-primary-600';
      case 'やや蒸し暑い': return 'text-accent-500';
      case '発汗注意': return 'text-accent-600';
      case '高リスク': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-primary-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 flex justify-center">
          <h1 className="flex items-center justify-center">
            <span className="sr-only">YAMA SENCE</span>
            <img
              src="/brand/yama-sence.svg"
              alt="YAMASENCE（ヤマセンス）"
              className="h-12 w-auto sm:h-14 md:h-16"
            />
          </h1>
        </div>

        <div className="mb-8 grid gap-8 lg:grid-cols-10">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-primary-100 lg:col-span-3">
            <h2 className="flex items-center gap-3 text-2xl font-semibold text-gray-900 mb-4 text-primary-700">
              <img
                src="/icons/weather.png"
                alt="気象条件アイコン"
                className="h-8 w-8"
              />
              <span>気象条件</span>
            </h2>
            
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  気温 (°C)
                </label>
                <input
                  type="number"
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  風速 (m/s)
                </label>
                <input
                  type="number"
                  value={windSpeed}
                  onChange={(e) => setWindSpeed(Number(e.target.value))}
                  min="0"
                  className="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  湿度 (%)
                </label>
                <input
                  type="number"
                  value={humidity}
                  onChange={(e) => setHumidity(Number(e.target.value))}
                  min="0"
                  max="100"
                  className="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  天気
                </label>
                <select
                  value={weather}
                  onChange={(e) => setWeather(e.target.value as Weather)}
                  className="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all bg-white"
                >
                  <option value="sunny">晴れ</option>
                  <option value="cloudy">曇り</option>
                  <option value="rain">雨</option>
                  <option value="snow">雪</option>
                </select>
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  活動レベル
                </label>
                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value as ActivityLevel)}
                  className="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all bg-white"
                >
                  <option value="low">低</option>
                  <option value="mid">中</option>
                  <option value="high">高</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-primary-100 lg:col-span-7">
            <h2 className="flex items-center gap-3 text-2xl font-semibold text-gray-900 mb-4 text-primary-700">
              <img
                src="/icons/layer.png"
                alt="服装レイヤーアイコン"
                className="h-8 w-8"
              />
              <span>服装レイヤー</span>
            </h2>
            
            {(['base', 'mid', 'insulation', 'shell', 'accessory'] as const).map(type => {
            const typeLabels: Record<string, string> = {
              base: 'ベースレイヤー',
              mid: 'ミドルレイヤー',
              insulation: '保温レイヤー',
              shell: 'シェルレイヤー',
              accessory: 'アクセサリー',
            };
            return (
              <div key={type} className="mb-5">
                <h3 className="text-base font-semibold text-gray-800 mb-3">
                  {typeLabels[type]}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {layerUnits
                    .filter(layer => layer.type === type)
                    .map(layer => (
                      <button
                        key={layer.id}
                        onClick={() => toggleLayer(layer.id)}
                        className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all transform hover:scale-105 active:scale-95 ${
                          selectedLayers.includes(layer.id)
                            ? 'bg-primary-600 text-white shadow-lg shadow-primary-200'
                            : 'bg-gray-100 text-gray-800 hover:bg-primary-50 hover:border-2 hover:border-primary-300 border-2 border-transparent'
                        }`}
                      >
                        {layer.name}
                      </button>
                    ))}
                </div>
              </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border border-primary-100">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 text-primary-700">結果</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center py-3 px-4 bg-primary-50 rounded-xl border-2 border-primary-100">
              <span className="text-base font-semibold text-gray-800">保温性:</span>
              <span className={`text-base ${getStatusColor(results.requiredWarmth, results.equippedWarmth)}`}>
                必要: {results.requiredWarmth} | 装備: {results.equippedWarmth}
              </span>
            </div>

            <div className="flex justify-between items-center py-3 px-4 bg-primary-50 rounded-xl border-2 border-primary-100">
              <span className="text-base font-semibold text-gray-800">防風性:</span>
              <span className={`text-base ${getStatusColor(results.requiredWindBlock, results.equippedWindBlock)}`}>
                必要: {results.requiredWindBlock} | 装備: {results.equippedWindBlock}
              </span>
            </div>

            <div className="flex justify-between items-center py-3 px-4 bg-primary-50 rounded-xl border-2 border-primary-100">
              <span className="text-base font-semibold text-gray-800">防水性:</span>
              <span className={`text-base ${getStatusColor(results.requiredWaterproof, results.equippedWaterproof)}`}>
                必要: {results.requiredWaterproof} | 装備: {results.equippedWaterproof}
              </span>
            </div>

            <div className="flex justify-between items-center py-3 px-4 bg-accent-50 rounded-xl border-2 border-accent-200">
              <span className="text-base font-semibold text-gray-800">発汗リスク:</span>
              <span className={`text-base font-bold ${getSweatRiskColor(results.sweatRiskLevel)}`}>
                {results.sweatRiskLevel} <span className="text-gray-600 font-normal">(指数: {results.sweatIndex.toFixed(1)})</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
