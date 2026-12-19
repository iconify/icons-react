import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f2ez1skjr.css';
import '../../css/s/sq0qj-baa.css';
import '../../css/z/z09_jkr6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f2ez1skjr"/><path class="sq0qj-baa"/><path class="z09_jkr6y"/></g>`,
		"fallback": "fmicon:user-tick-bulk",
	});
}

export default Component;
