import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k4-nqmb7i.css';
import '../../css/u/ua2g1fjxu.css';
import '../../css/x/x7edwmc1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k4-nqmb7i"/><path class="ua2g1fjxu"/><path class="x7edwmc1t"/></g>`,
		"fallback": "fmicon:wind-2-bold",
	});
}

export default Component;
