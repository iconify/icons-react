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
		"content": `<style>.mvlpwbwqy {
  fill: currentColor;
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m4 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m6.355 7a1 1 0 0 1-.318.732a2.99 2.99 0 0 0-.641 3.769A1 1 0 0 1 11.53 21H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h9.355a1 1 0 0 1 1 1Zm2.352 2.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414M8 17a1 1 0 1 0-2 0a1 1 0 0 0 2 0");
}
</style><path class="mvlpwbwqy"/>`,
		"fallback": "coolicons:server-check-corner-fill-sharp",
	});
}

export default Component;
