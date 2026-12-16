import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l07u9e-dk.css';
import '../../css/r/rp1ck_beb.css';
import '../../css/w/w1g_w1bro.css';
import '../../css/e/e0u8ukhal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l07u9e-dk"/><path class="rp1ck_beb wm-a"/><path class="w1g_w1bro wm-a"/><path class="e0u8ukhal"/></g>`,
		"fallback": "withicons:calendar-cog-duo",
	});
}

export default Component;
