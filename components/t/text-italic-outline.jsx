import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fq_kgxbzo.css';
import '../../css/i/iwzyiw4px.css';
import '../../css/w/w3g79mbmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fq_kgxbzo"/><path class="iwzyiw4px"/><path class="w3g79mbmq"/></g>`,
		"fallback": "fmicon:text-italic-outline",
	});
}

export default Component;
