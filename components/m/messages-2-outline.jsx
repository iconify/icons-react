import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l9gzztbcb.css';
import '../../css/t/tgz3g1bgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l9gzztbcb"/><path class="tgz3g1bgv"/></g>`,
		"fallback": "fmicon:messages-2-outline",
	});
}

export default Component;
