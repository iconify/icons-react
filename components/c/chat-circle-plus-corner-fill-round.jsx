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
		"content": `<style>.u_7p4_bxi {
  fill: currentColor;
  d: path("m2.019 20.804l.935-4.673a9.945 9.945 0 1 1 18.986-3.82a1.001 1.001 0 0 1-1.734.648a3.006 3.006 0 0 0-5.134 1.364a1 1 0 0 1-.749.749a2.96 2.96 0 0 0-1.413.769a3 3 0 0 0 .049 4.365a1 1 0 0 1-.648 1.734a10 10 0 0 1-4.441-.894l-4.674.935a1 1 0 0 1-1.177-1.177M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="u_7p4_bxi"/>`,
		"fallback": "coolicons:chat-circle-plus-corner-fill-round",
	});
}

export default Component;
