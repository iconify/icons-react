import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i2r2i4b2j.css';
import '../../css/q/qhvzxmbrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i2r2i4b2j"/><path class="qhvzxmbrx"/></g>`,
		"fallback": "fmicon:lovely-outline",
	});
}

export default Component;
