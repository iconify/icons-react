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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.zgi6vkv7j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.764 18.82c3.432-3.294 8.094-5.308 13.236-5.308s9.804 2.014 13.236 5.308M14.323 35.76v-3.09c0-5.345 4.333-9.677 9.677-9.677s9.677 4.332 9.677 9.677v3.092");
}
</style><circle class="cpk0fnbgt"/><path class="zgi6vkv7j"/>`,
		"fallback": "arcticons:one-tap-away",
	});
}

export default Component;
