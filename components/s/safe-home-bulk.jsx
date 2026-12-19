import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/ml2x_l_sq.css';
import '../../css/g/g8nz4y68c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ml2x_l_sq"/><path class="g8nz4y68c"/></g>`,
		"fallback": "fmicon:safe-home-bulk",
	});
}

export default Component;
