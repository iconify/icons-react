import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lfcfs3bxh.css';
import '../../css/p/p__hmlbrf.css';
import '../../css/h/hakf8v83k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lfcfs3bxh"/><path class="p__hmlbrf"/><path class="hakf8v83k"/></g>`,
		"fallback": "fmicon:camera-outline",
	});
}

export default Component;
