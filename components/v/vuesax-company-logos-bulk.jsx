import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w35yin4ty.css';
import '../../css/u/ub1hjzb9l.css';
import '../../css/b/brkfqjbwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w35yin4ty"/><path class="ub1hjzb9l"/><path class="brkfqjbwm"/></g>`,
		"fallback": "fmicon:vuesax-company-logos-bulk",
	});
}

export default Component;
