import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nqsljf3qr.css';
import '../../css/c/coa9gtb4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nqsljf3qr"/><path class="coa9gtb4z"/></g>`,
		"fallback": "fmicon:xrp-xrp-bulk",
	});
}

export default Component;
