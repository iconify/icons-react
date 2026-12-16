import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qh3g6f6hc.css';
import '../../css/s/skuuckbde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qh3g6f6hc wm-k"/><path class="skuuckbde wm-s"/></g>`,
		"fallback": "withicons:spray-can-solid",
	});
}

export default Component;
