import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/leyy-lkuj.css';
import '../../css/z/z5s7epbkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="leyy-lkuj"/><path class="z5s7epbkk"/></g>`,
		"fallback": "fmicon:arrow-up-2-bold",
	});
}

export default Component;
