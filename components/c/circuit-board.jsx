import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/e/e63yjlb8o.css';
import '../../css/e/eeyrxsg8x.css';
import '../../css/t/tocdsrivu.css';
import '../../css/c/cf1lf7bwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="e63yjlb8o"/><path class="eeyrxsg8x"/><path class="tocdsrivu"/><path class="cf1lf7bwl"/></g>`,
		"fallback": "kubai-line:circuit-board",
	});
}

export default Component;
