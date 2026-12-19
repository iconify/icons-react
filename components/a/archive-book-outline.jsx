import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kwpyttb9p.css';
import '../../css/y/yk0ssfbae.css';
import '../../css/k/k-dfvpuzz.css';
import '../../css/t/t4j7y8bop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kwpyttb9p"/><path class="yk0ssfbae"/><path class="k-dfvpuzz"/><path class="t4j7y8bop"/></g>`,
		"fallback": "fmicon:archive-book-outline",
	});
}

export default Component;
