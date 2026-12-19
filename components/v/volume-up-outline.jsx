import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cqb-y0bng.css';
import '../../css/z/z5fk0dbuu.css';
import '../../css/w/wadsquexm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cqb-y0bng"/><path class="z5fk0dbuu"/><path class="wadsquexm"/></g>`,
		"fallback": "fmicon:volume-up-outline",
	});
}

export default Component;
