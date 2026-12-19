import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hagf1_bsa.css';
import '../../css/x/xbudu6g2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hagf1_bsa"/><path class="xbudu6g2x"/></g>`,
		"fallback": "fmicon:mouse-circle-bulk",
	});
}

export default Component;
