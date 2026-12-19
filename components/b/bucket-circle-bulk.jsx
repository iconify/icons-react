import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/f/fw0fwcbtb.css';
import '../../css/q/q8bek7pgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="fw0fwcbtb"/><path class="q8bek7pgr"/></g>`,
		"fallback": "fmicon:bucket-circle-bulk",
	});
}

export default Component;
