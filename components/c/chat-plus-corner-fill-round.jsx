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
		"content": `<style>.sn9x5db_g {
  fill: currentColor;
  d: path("M2 17V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5.347a1 1 0 0 1-1.747.665a2.97 2.97 0 0 0-1.37-.884a3.007 3.007 0 0 0-3.811 2.195a1 1 0 0 1-.749.749a3.01 3.01 0 0 0-2.233 2.178a1 1 0 0 1-.968.75H9c-.764 0-1.728.143-2.293.708l-1 .999a1.71 1.71 0 0 1-1.498.485c-.461-.078-.866-.328-1.193-.655a3.4 3.4 0 0 1-.732-1.116A3.7 3.7 0 0 1 2 17m17-2v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="sn9x5db_g"/>`,
		"fallback": "coolicons:chat-plus-corner-fill-round",
	});
}

export default Component;
