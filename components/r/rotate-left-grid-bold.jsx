import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k7o4iebcn.css';
import '../../css/f/f8_ncznuc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k7o4iebcn"/><path class="f8_ncznuc"/></g>`,
		"fallback": "fmicon:rotate-left-grid-bold",
	});
}

export default Component;
