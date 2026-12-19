import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cv_5gikkt.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/q/qyntkabje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cv_5gikkt"/><path class="hlu85ipeu"/><path class="qyntkabje"/></g>`,
		"fallback": "fmicon:timer-2-bulk",
	});
}

export default Component;
