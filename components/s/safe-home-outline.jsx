import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n5ohkfsjs.css';
import '../../css/s/sxu2pyb7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n5ohkfsjs"/><path class="sxu2pyb7h"/></g>`,
		"fallback": "fmicon:safe-home-outline",
	});
}

export default Component;
