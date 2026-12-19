import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o5i_s30pq.css';
import '../../css/n/ng5wrjqrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o5i_s30pq"/><path class="ng5wrjqrv"/></g>`,
		"fallback": "fmicon:magic-star-outline",
	});
}

export default Component;
