import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g5gjscb9s.css';
import '../../css/c/clm689b4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g5gjscb9s"/><path class="clm689b4v"/></g>`,
		"fallback": "fmicon:direct-up-bulk",
	});
}

export default Component;
