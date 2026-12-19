import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/irw5ehsqm.css';
import '../../css/g/g56bh1bhs.css';
import '../../css/j/j-okul59n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="irw5ehsqm"/><path class="g56bh1bhs"/><path class="j-okul59n"/></g>`,
		"fallback": "fmicon:notification-favorite-outline",
	});
}

export default Component;
