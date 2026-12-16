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
		"content": `<style>.fn-wiip5h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 24.321h25.227c1.684 0 2.289-.277 3.084-1.072c-.84-1.452-.352-5.815.84-7.008c1.458.842 2.648 2.579 3.084 4.205c1.621-.435 3.307-.339 4.765.504c0 1.68-3.922 4.182-5.606 4.26c-11 19.052-31.394 17.108-31.394-.889m2-5h3v3h-3z");
}

.tt-lonz8w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.5 19.321h3v3h-3zm5 0h3v3h-3zm5 0h3v3h-3zm-10-5h3v3h-3zm5 0h3v3h-3zm5 0h3v3h-3zm0-5h3v3h-3zm5 10h3v3h-3z");
}
</style><path class="fn-wiip5h"/><path class="tt-lonz8w"/>`,
		"fallback": "arcticons:docker",
	});
}

export default Component;
