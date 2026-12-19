import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hvz3slthe.css';
import '../../css/i/i1rqg8bvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hvz3slthe"/><path class="i1rqg8bvl"/></g>`,
		"fallback": "fmicon:drop-bulk",
	});
}

export default Component;
