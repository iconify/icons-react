import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w7yr7nbkq.css';
import '../../css/j/j-rbulb7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w7yr7nbkq"/><path class="j-rbulb7p"/></g>`,
		"fallback": "fmicon:document-previous-bold",
	});
}

export default Component;
