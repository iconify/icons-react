import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cjr8l5b_g.css';
import '../../css/k/k6qll5n_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cjr8l5b_g"/><path class="k6qll5n_v"/></g>`,
		"fallback": "fmicon:cloud-remove-bulk",
	});
}

export default Component;
