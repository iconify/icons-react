import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/r/rrfe6rbol.css';
import '../../css/w/wzbtc512b.css';
import '../../css/x/xhgvo6bxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="n1xnc4fyw"/><path class="rrfe6rbol"/><path class="wzbtc512b"/><path class="xhgvo6bxh"/></g>`,
		"fallback": "kineticons:disc-3-duotone",
	});
}

export default Component;
