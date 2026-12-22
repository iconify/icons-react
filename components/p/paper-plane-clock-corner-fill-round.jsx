import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ax7etzh6x {
  fill: currentColor;
  d: path("m5.312 8.274l-1.865-.932a1.415 1.415 0 0 1 .185-2.607l7.103-2.367a1.499 1.499 0 0 1 1.897 1.897l-2.367 7.103a1.416 1.416 0 0 1-2.607.185l-.932-1.865l1.981-1.981a.999.999 0 1 0-1.414-1.414ZM11 17a6 6 0 1 1 12 0a6 6 0 0 1-12 0m2 0a4 4 0 1 0 8 0a4 4 0 0 0-8 0m5-2v1h1a1 1 0 0 1 0 2h-2a1 1 0 0 1-1-1v-2a1 1 0 0 1 2 0");
}
</style><path class="ax7etzh6x"/>`,
		"fallback": "coolicons:paper-plane-clock-corner-fill-round",
	});
}

export default Component;
