import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n98w8bclu.css';
import '../../css/e/ezhewh-yo.css';
import '../../css/k/ky-fj85cl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n98w8bclu"/><path class="ezhewh-yo"/><path class="ky-fj85cl"/></g>`,
		"fallback": "fmicon:security-time-outline",
	});
}

export default Component;
