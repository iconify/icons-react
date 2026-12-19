import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oq03fpbwr.css';
import '../../css/p/p__hmlbrf.css';
import '../../css/l/lql90bcan.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oq03fpbwr"/><path class="p__hmlbrf"/><path class="lql90bcan"/></g>`,
		"fallback": "fmicon:camera-bulk",
	});
}

export default Component;
