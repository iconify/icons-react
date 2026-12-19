import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m86um30tb.css';
import '../../css/k/k7bqplb1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m86um30tb"/><path class="k7bqplb1a"/></g>`,
		"fallback": "fmicon:line-arrow-down-outline",
	});
}

export default Component;
