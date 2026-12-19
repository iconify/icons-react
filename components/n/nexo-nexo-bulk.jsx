import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o1dc7yp8t.css';
import '../../css/v/v4wssg5gp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o1dc7yp8t"/><path class="v4wssg5gp"/></g>`,
		"fallback": "fmicon:nexo-nexo-bulk",
	});
}

export default Component;
