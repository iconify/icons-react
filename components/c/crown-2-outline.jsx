import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x2k05jahu.css';
import '../../css/l/lc4ua6bjy.css';
import '../../css/v/vhwjgtp8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x2k05jahu"/><path class="lc4ua6bjy"/><path class="vhwjgtp8v"/></g>`,
		"fallback": "fmicon:crown-2-outline",
	});
}

export default Component;
