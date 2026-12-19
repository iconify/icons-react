import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hc5-42ndy.css';
import '../../css/n/n4b2l_bjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hc5-42ndy"/><path class="n4b2l_bjv"/></g>`,
		"fallback": "fmicon:compass-bulk",
	});
}

export default Component;
