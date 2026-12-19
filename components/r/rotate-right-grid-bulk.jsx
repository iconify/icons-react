import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/klgclrypw.css';
import '../../css/z/zk54bniag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="klgclrypw"/><path class="zk54bniag"/></g>`,
		"fallback": "fmicon:rotate-right-grid-bulk",
	});
}

export default Component;
