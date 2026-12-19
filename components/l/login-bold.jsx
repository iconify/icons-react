import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/re-z4ubxt.css';
import '../../css/o/oiq73kt3t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="re-z4ubxt"/><path class="oiq73kt3t"/></g>`,
		"fallback": "fmicon:login-bold",
	});
}

export default Component;
