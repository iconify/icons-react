import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rjwxf9bha.css';
import '../../css/n/n_0lp1wjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rjwxf9bha"/><path class="n_0lp1wjd"/></g>`,
		"fallback": "fmicon:grammerly-outline",
	});
}

export default Component;
