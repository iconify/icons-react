import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.joqifj4zj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31 11.5a12.5 12.5 0 0 0-8.381 3.248c-2.03 1.844-4.39 2.025-6.975 1.176a8.5 8.5 0 1 0 0 16.152c2.586-.849 4.944-.668 6.975 1.176A12.5 12.5 0 0 0 31 36.5c6.904 0 12.5-5.596 12.5-12.5S37.904 11.5 31 11.5");
}

.pslcwgd4j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.506 25.386c.39.499.877.685 1.556.685h.94c.873 0 1.582-.698 1.582-1.563s-.709-1.562-1.583-1.562h-1.036c-.875 0-1.585-.7-1.585-1.562s.711-1.564 1.588-1.564h.935c.679 0 1.167.186 1.556.685M36.62 26.07v-2.578c0-.863-.71-1.563-1.586-1.563s-1.587.7-1.587 1.563m0 2.578v-4.14M17.67 24.508c0 .863.71 1.563 1.586 1.563s1.587-.7 1.587-1.563v-1.016c0-.863-.71-1.562-1.587-1.562s-1.586.7-1.586 1.562m0-1.562v6.25m5.259-4.688c0-.863.71-1.563 1.586-1.563s1.587.7 1.587 1.563v1.016c0 .863-.71 1.562-1.587 1.562s-1.586-.7-1.586-1.562zm5.259 0c0-.863.71-1.563 1.586-1.563s1.587.7 1.587 1.563v1.016c0 .863-.71 1.562-1.587 1.562s-1.586-.7-1.586-1.562z");
}
</style><path class="joqifj4zj"/><path class="pslcwgd4j"/>`,
		"fallback": "arcticons:spoon",
	});
}

export default Component;
