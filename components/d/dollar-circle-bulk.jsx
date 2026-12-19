import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ekkf4ebrz.css';
import '../../css/v/vpd85dbob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ekkf4ebrz"/><path class="vpd85dbob"/></g>`,
		"fallback": "fmicon:dollar-circle-bulk",
	});
}

export default Component;
