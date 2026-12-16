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
		"content": `<style>.g7he7cp3c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m14.53 6.922l4.595 8.289l-4.22 7.595a2.44 2.44 0 0 0 0 2.372l4.22 7.614l-4.595 8.289a4.87 4.87 0 0 1-2.063-1.941L5.153 26.43a4.9 4.9 0 0 1 0-4.876l7.314-12.71a4.9 4.9 0 0 1 2.063-1.932zm21 1.932l7.314 12.71a4.87 4.87 0 0 1 0 4.876L35.53 39.15a4.88 4.88 0 0 1-4.22 2.438h-7.314l9.096-16.4a2.44 2.44 0 0 0 0-2.363l-9.096-16.4h7.314a4.88 4.88 0 0 1 4.22 2.438z");
}

.j1q7dcseu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.68 41.578c-.75 0-1.5-.178-2.157-.497l9.02-16.27a1.68 1.68 0 0 0 0-1.632l-9.02-16.26a4.9 4.9 0 0 1 2.157-.507h7.314l9.096 16.4a2.44 2.44 0 0 1 0 2.363l-9.096 16.4H16.68z");
}
</style><path class="g7he7cp3c"/><path class="j1q7dcseu"/>`,
		"fallback": "arcticons:cloudflare-workers",
	});
}

export default Component;
