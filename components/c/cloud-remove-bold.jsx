import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k6qll5n_v.css';
import '../../css/b/bj36v7b0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k6qll5n_v"/><path class="bj36v7b0t"/></g>`,
		"fallback": "fmicon:cloud-remove-bold",
	});
}

export default Component;
