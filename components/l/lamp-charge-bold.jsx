import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vfd1-slxa.css';
import '../../css/o/ozc647m3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vfd1-slxa"/><path class="ozc647m3y"/></g>`,
		"fallback": "fmicon:lamp-charge-bold",
	});
}

export default Component;
