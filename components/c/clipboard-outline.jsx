import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q1-mp-qpk.css';
import '../../css/p/p4d8mbccl.css';
import '../../css/n/np6a24j8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q1-mp-qpk"/><path class="p4d8mbccl"/><path class="np6a24j8h"/></g>`,
		"fallback": "fmicon:clipboard-outline",
	});
}

export default Component;
