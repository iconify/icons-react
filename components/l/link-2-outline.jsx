import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e7l848xte.css';
import '../../css/g/gwzbg_brv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e7l848xte"/><path class="gwzbg_brv"/></g>`,
		"fallback": "fmicon:link-2-outline",
	});
}

export default Component;
