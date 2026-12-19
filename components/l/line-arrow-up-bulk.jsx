import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kui2piofp.css';
import '../../css/c/ca2d0ib_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kui2piofp"/><path class="ca2d0ib_j"/></g>`,
		"fallback": "fmicon:line-arrow-up-bulk",
	});
}

export default Component;
