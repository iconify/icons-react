import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qhbftzb8h.css';
import '../../css/g/gl78hdcoo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qhbftzb8h"/><path class="gl78hdcoo"/></g>`,
		"fallback": "fmicon:flag-bulk",
	});
}

export default Component;
