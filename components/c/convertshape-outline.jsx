import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j3phezbfd.css';
import '../../css/g/g5nx_0xfa.css';
import '../../css/u/uuk-cabfr.css';
import '../../css/l/lp_adybjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j3phezbfd"/><path class="g5nx_0xfa"/><path class="uuk-cabfr"/><path class="lp_adybjq"/></g>`,
		"fallback": "fmicon:convertshape-outline",
	});
}

export default Component;
