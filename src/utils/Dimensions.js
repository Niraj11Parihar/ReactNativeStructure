import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

const guidelineBaseWidth = 375; // Standard design width (iPhone X)
const guidelineBaseHeight = 812;

export const SW = (size) => (width / guidelineBaseWidth) * size; // Scaled Width
export const SH = (size) => (height / guidelineBaseHeight) * size; // Scaled Height
export const SF = (size) => size; // Scaled Font (usually direct)
