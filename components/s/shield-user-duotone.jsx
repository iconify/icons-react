import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ezzhmbj5r.css';
import '../../css/y/yfymg5b-i.css';
import '../../css/v/vwdu73b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ezzhmbj5r"/><path class="ezzhmbj5r"/><path class="yfymg5b-i"/><path class="vwdu73b8x"/></g>`,
		"fallback": "kineticons:shield-user-duotone",
	});
}

export default Component;
