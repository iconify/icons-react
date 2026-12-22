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
		"content": `<style>.vus2j1bcs {
  fill: currentColor;
  d: path("M18 3a4 4 0 0 1 .178 7.999l-.046.001H6a4 4 0 0 1 0-8ZM8 7a1 1 0 1 0-2 0a1 1 0 0 0 2 0m3 11v2a1 1 0 0 1-1 1H6a4 4 0 0 1 0-8h6.336a1.002 1.002 0 0 1 .707 1.707l-1.168 1.168A3 3 0 0 0 11 18m2 3v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1m-6-3a1 1 0 1 0 0-2a1 1 0 0 0 0 2");
}
</style><path class="vus2j1bcs"/>`,
		"fallback": "coolicons:server-edit-corner-fill-round",
	});
}

export default Component;
