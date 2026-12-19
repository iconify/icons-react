import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b4g0d1bqy.css';
import '../../css/e/esldu3bzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b4g0d1bqy"/><path class="esldu3bzv"/></g>`,
		"fallback": "fmicon:like-shapes-bulk",
	});
}

export default Component;
