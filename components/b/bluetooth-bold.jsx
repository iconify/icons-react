import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/htlcqubun.css';
import '../../css/q/qdv0kkhnd.css';
import '../../css/u/u7tq85bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="htlcqubun"/><path class="qdv0kkhnd"/><path class="u7tq85bnd"/></g>`,
		"fallback": "fmicon:bluetooth-bold",
	});
}

export default Component;
