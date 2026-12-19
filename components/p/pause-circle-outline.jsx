import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w5swfob7r.css';
import '../../css/n/n91k-4v9h.css';
import '../../css/l/l1ld6giam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w5swfob7r"/><path class="n91k-4v9h"/><path class="l1ld6giam"/></g>`,
		"fallback": "fmicon:pause-circle-outline",
	});
}

export default Component;
