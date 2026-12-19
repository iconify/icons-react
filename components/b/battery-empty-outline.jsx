import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uoxda64qe.css';
import '../../css/g/gt524iere.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uoxda64qe"/><path class="gt524iere"/></g>`,
		"fallback": "fmicon:battery-empty-outline",
	});
}

export default Component;
