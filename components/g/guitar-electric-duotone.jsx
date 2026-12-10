import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j_o1ks4pm.css';
import '../../css/z/zcnx1bc1s.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j_o1ks4pm"/><path class="zcnx1bc1s"/></g>`,
		"fallback": "pullo:guitar-electric-duotone",
	});
}

export default Component;
