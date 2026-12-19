import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tkkon98kl.css';
import '../../css/q/qyntkabje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tkkon98kl"/><path class="qyntkabje"/></g>`,
		"fallback": "fmicon:timer-2-bold",
	});
}

export default Component;
