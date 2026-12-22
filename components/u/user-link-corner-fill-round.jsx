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
		"content": `<style>.dm4xy3b1o {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m4.669 15H3a1 1 0 0 1-1-1a6.97 6.97 0 0 1 1.913-4.81a7 7 0 0 1 4.693-2.188a1 1 0 0 1 .964 1.423a6 6 0 0 0-.575 2.578a5.94 5.94 0 0 0 .578 2.569A1 1 0 0 1 8.669 22M15 22a4 4 0 0 1 0-8a1 1 0 0 1 0 2a2 2 0 1 0 0 4a1 1 0 0 1 0 2m3-8a4 4 0 0 1 0 8a1 1 0 0 1 0-2a2 2 0 1 0 0-4a1 1 0 0 1 0-2m-3 3h3a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2");
}
</style><path class="dm4xy3b1o"/>`,
		"fallback": "coolicons:user-link-corner-fill-round",
	});
}

export default Component;
