import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f__nic5ty.css';
import '../../css/f/fui3tvtyr.css';
import '../../css/l/ln2xwbcsy.css';
import '../../css/w/w6105m-jv.css';
import '../../css/s/slv365_-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f__nic5ty"/><path class="fui3tvtyr"/><path class="ln2xwbcsy"/><path class="w6105m-jv"/><path class="slv365_-o"/></g>`,
		"fallback": "kineticons:heading-4",
	});
}

export default Component;
