import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j24eqbthi.css';
import '../../css/l/lgyen-bjj.css';
import '../../css/c/cpe3uybix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j24eqbthi"/><path class="lgyen-bjj"/><path class="cpe3uybix"/></g>`,
		"fallback": "fmicon:video-bulk",
	});
}

export default Component;
