import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oh0dm43lj.css';
import '../../css/l/lp_adybjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oh0dm43lj"/><path class="lp_adybjq"/></g>`,
		"fallback": "fmicon:rotate-right-grid-outline",
	});
}

export default Component;
