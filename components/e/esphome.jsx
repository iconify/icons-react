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
		"content": `<style>.cse74kbrh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m41.53 21.371l-15.5-14.24a3 3 0 0 0-4.06 0l-15.5 14.24a3 3 0 0 0-.97 2.21v16.08a2 2 0 0 0 2 2h33a2 2 0 0 0 2-2V23.58a3 3 0 0 0-.97-2.21");
}

.zx6m5o8ht {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.5 41.501v-24h13v4.5h-9v4h9v4h-9v3.5h9v4h-9");
}
</style><path class="cse74kbrh"/><path class="zx6m5o8ht"/>`,
		"fallback": "arcticons:esphome",
	});
}

export default Component;
