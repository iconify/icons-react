import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n_2fwib2s.css';
import '../../css/u/u-omk4b_j.css';
import '../../css/i/ilm_jcpla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n_2fwib2s"/><path class="u-omk4b_j"/><path class="ilm_jcpla"/></g>`,
		"fallback": "fmicon:status-bold",
	});
}

export default Component;
