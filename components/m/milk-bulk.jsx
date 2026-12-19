import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f1trvukqi.css';
import '../../css/n/n3pd-b71z.css';
import '../../css/h/hy-r6bbjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f1trvukqi"/><path class="n3pd-b71z"/><path class="hy-r6bbjv"/></g>`,
		"fallback": "fmicon:milk-bulk",
	});
}

export default Component;
