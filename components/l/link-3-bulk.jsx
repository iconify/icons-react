import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ruqf9ej4u.css';
import '../../css/r/rl3c4ybpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ruqf9ej4u"/><path class="rl3c4ybpe"/></g>`,
		"fallback": "fmicon:link-3-bulk",
	});
}

export default Component;
