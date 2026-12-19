import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gzi2v5b4o.css';
import '../../css/i/idcdx3bor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gzi2v5b4o"/><path class="idcdx3bor"/></g>`,
		"fallback": "fmicon:quote-up-bold",
	});
}

export default Component;
