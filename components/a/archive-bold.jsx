import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r0irczb4c.css';
import '../../css/q/qk9_0oh_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r0irczb4c"/><path class="qk9_0oh_y"/></g>`,
		"fallback": "fmicon:archive-bold",
	});
}

export default Component;
