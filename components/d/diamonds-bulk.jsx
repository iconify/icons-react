import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gec1o3bcv.css';
import '../../css/o/oe6xpkbsm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gec1o3bcv"/><path class="oe6xpkbsm"/></g>`,
		"fallback": "fmicon:diamonds-bulk",
	});
}

export default Component;
