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
		"content": `<style>.j951gky2f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m11 24l-2-2v4z");
}

.lyhwgvpzt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.5 24.5v-6h-10v11h13m12-11h-11V24h11v5.5h-4m7 0v-11h11v7h-7m-16 2h2v2h-2z");
}
</style><path class="lyhwgvpzt"/><path class="j951gky2f"/>`,
		"fallback": "arcticons:open-streaming-platform",
	});
}

export default Component;
