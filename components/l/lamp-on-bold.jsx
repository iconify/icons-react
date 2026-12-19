import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v8_f5rsnl.css';
import '../../css/v/vfd1-slxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v8_f5rsnl"/><path class="vfd1-slxa"/></g>`,
		"fallback": "fmicon:lamp-on-bold",
	});
}

export default Component;
