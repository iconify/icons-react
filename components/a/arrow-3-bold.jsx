import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rfavfjbuv.css';
import '../../css/g/g4jqsccls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rfavfjbuv"/><path class="g4jqsccls"/></g>`,
		"fallback": "fmicon:arrow-3-bold",
	});
}

export default Component;
