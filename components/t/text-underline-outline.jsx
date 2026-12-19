import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y5j7ykl7a.css';
import '../../css/z/z0dux0bxb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y5j7ykl7a"/><path class="z0dux0bxb"/></g>`,
		"fallback": "fmicon:text-underline-outline",
	});
}

export default Component;
