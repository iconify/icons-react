import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wguq-qpmv.css';
import '../../css/i/i9la8w90z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wguq-qpmv"/><path class="i9la8w90z"/></g>`,
		"fallback": "fmicon:finger-cricle-bold",
	});
}

export default Component;
