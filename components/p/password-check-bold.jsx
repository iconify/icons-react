import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q3lybfh7m.css';
import '../../css/h/hzfd3dm0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q3lybfh7m"/><path class="hzfd3dm0y"/></g>`,
		"fallback": "fmicon:password-check-bold",
	});
}

export default Component;
