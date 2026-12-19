import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x4edmvb7u.css';
import '../../css/o/oonj60y0n.css';
import '../../css/u/uf493bcke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x4edmvb7u"/><path class="oonj60y0n"/><path class="uf493bcke"/></g>`,
		"fallback": "fmicon:send-arrow-bulk",
	});
}

export default Component;
