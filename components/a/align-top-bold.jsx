import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lst94q9qb.css';
import '../../css/j/jlikmjb9y.css';
import '../../css/m/ml7ptzxzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lst94q9qb"/><path class="jlikmjb9y"/><path class="ml7ptzxzz"/></g>`,
		"fallback": "fmicon:align-top-bold",
	});
}

export default Component;
