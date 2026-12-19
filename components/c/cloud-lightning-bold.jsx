import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qcqfn8b5e.css';
import '../../css/s/s6k62ccqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qcqfn8b5e"/><path class="s6k62ccqw"/></g>`,
		"fallback": "fmicon:cloud-lightning-bold",
	});
}

export default Component;
