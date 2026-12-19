import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a83bgf6bb.css';
import '../../css/o/oz0915ifu.css';
import '../../css/c/c8346u61p.css';
import '../../css/r/r48g30b8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a83bgf6bb"/><path class="oz0915ifu"/><path class="c8346u61p"/><path class="r48g30b8d"/></g>`,
		"fallback": "fmicon:message-programming-outline",
	});
}

export default Component;
