import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aaco-mb9l.css';
import '../../css/d/d7hlo3ldp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aaco-mb9l"/><path class="d7hlo3ldp"/></g>`,
		"fallback": "fmicon:row-vertical-outline",
	});
}

export default Component;
