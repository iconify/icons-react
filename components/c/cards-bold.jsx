import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p3kuyjb1t.css';
import '../../css/x/x2ie0wbfr.css';
import '../../css/n/nzh---79b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p3kuyjb1t"/><path class="x2ie0wbfr"/><path class="nzh---79b"/></g>`,
		"fallback": "fmicon:cards-bold",
	});
}

export default Component;
