import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g2ebbfl0p.css';
import '../../css/a/a8xj5rbio.css';
import '../../css/e/e_943z-ci.css';
import '../../css/s/sc68l2b5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g2ebbfl0p"/><path class="a8xj5rbio"/><path class="e_943z-ci"/><path class="sc68l2b5l"/></g>`,
		"fallback": "fmicon:mobile-programming-outline",
	});
}

export default Component;
