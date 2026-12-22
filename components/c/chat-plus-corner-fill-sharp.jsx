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
		"content": `<style>.yre3yvbog {
  fill: currentColor;
  d: path("M11.122 18H7.414l-3.707 3.707A1 1 0 0 1 2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v9.347a1 1 0 0 1-1.747.665a2.97 2.97 0 0 0-1.37-.884a3.007 3.007 0 0 0-3.811 2.195a1 1 0 0 1-.749.749a3.01 3.01 0 0 0-2.233 2.178a1 1 0 0 1-.968.75M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="yre3yvbog"/>`,
		"fallback": "coolicons:chat-plus-corner-fill-sharp",
	});
}

export default Component;
