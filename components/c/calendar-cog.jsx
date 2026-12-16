import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e0u8ukhal.css';
import '../../css/w/w1g_w1bro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e0u8ukhal"/><path class="w1g_w1bro wm-a"/></g>`,
		"fallback": "withicons:calendar-cog",
	});
}

export default Component;
