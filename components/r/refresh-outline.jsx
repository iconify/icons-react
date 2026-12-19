import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q7lya2b6m.css';
import '../../css/p/pu8dk0b8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q7lya2b6m"/><path class="pu8dk0b8d"/></g>`,
		"fallback": "fmicon:refresh-outline",
	});
}

export default Component;
