import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g71r1gbfm.css';
import '../../css/e/eqhe8abeh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g71r1gbfm"/><path class="eqhe8abeh"/></g>`,
		"fallback": "fmicon:sidebar-left-bold",
	});
}

export default Component;
