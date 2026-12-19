import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lb5-mu6mg.css';
import '../../css/m/mjuzz22bv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lb5-mu6mg"/><path class="mjuzz22bv"/></g>`,
		"fallback": "fmicon:calendar-bold",
	});
}

export default Component;
