import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qyntkabje.css';
import '../../css/k/kshzaeabg.css';
import '../../css/e/e11zu0bfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qyntkabje"/><path class="kshzaeabg"/><path class="e11zu0bfl"/></g>`,
		"fallback": "fmicon:timer-pause-bold",
	});
}

export default Component;
