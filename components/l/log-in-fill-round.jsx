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
		"content": `<style>.l-03eacje {
  fill: currentColor;
  d: path("M12 2h3a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22h-3a5 5 0 0 1-5-5v-2h2a2.999 2.999 0 0 0 5.121 2.121l3-3a3 3 0 0 0 0-4.242l-3-3A3 3 0 0 0 9 9H7V7a5 5 0 0 1 5-5m-.707 7.707a.999.999 0 1 1 1.414-1.414l3 3a1 1 0 0 1 0 1.414l-3 3a.999.999 0 1 1-1.414-1.414L12.586 13H5a1 1 0 0 1 0-2h7.586Z");
}
</style><path class="l-03eacje"/>`,
		"fallback": "coolicons:log-in-fill-round",
	});
}

export default Component;
