import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s6_48t7pc.css';
import '../../css/a/a93bmr5pl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s6_48t7pc"/><path class="a93bmr5pl"/></g>`,
		"fallback": "fmicon:monitor-bulk",
	});
}

export default Component;
