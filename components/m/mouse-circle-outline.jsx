import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/krmw8cazw.css';
import '../../css/c/csy1yy6lh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="krmw8cazw"/><path class="csy1yy6lh"/></g>`,
		"fallback": "fmicon:mouse-circle-outline",
	});
}

export default Component;
