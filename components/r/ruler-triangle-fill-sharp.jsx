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
		"content": `<style>.xwh3mbc4u {
  fill: currentColor;
  d: path("M2 18h3a1 1 0 0 0 0-2H2v-2h5a1 1 0 0 0 0-2H2v-2h3a1 1 0 0 0 0-2H2V2a1.002 1.002 0 0 1 1.707-.707l19 19A1 1 0 0 1 22 22H3a1 1 0 0 1-1-1Z");
}
</style><path class="xwh3mbc4u"/>`,
		"fallback": "coolicons:ruler-triangle-fill-sharp",
	});
}

export default Component;
