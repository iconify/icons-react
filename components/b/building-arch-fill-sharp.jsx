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
		"content": `<style>.p8abv8n0p {
  fill: currentColor;
  d: path("M3 22a1 1 0 0 1 0-2V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v15a1 1 0 0 1 0 2h-6v-7a3 3 0 1 0-6 0v7Z");
}
</style><path class="p8abv8n0p"/>`,
		"fallback": "coolicons:building-arch-fill-sharp",
	});
}

export default Component;
