import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e7ecfrbay.css';
import '../../css/u/u-omk4b_j.css';
import '../../css/j/j2enrk-og.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e7ecfrbay"/><path class="u-omk4b_j"/><path class="j2enrk-og"/></g>`,
		"fallback": "fmicon:status-bulk",
	});
}

export default Component;
