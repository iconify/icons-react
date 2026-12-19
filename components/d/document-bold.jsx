import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cfqzc2bra.css';
import '../../css/w/w7yr7nbkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cfqzc2bra"/><path class="w7yr7nbkq"/></g>`,
		"fallback": "fmicon:document-bold",
	});
}

export default Component;
