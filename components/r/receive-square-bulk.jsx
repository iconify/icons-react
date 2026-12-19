import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yuh4s2bik.css';
import '../../css/e/e9v5zbcdq.css';
import '../../css/h/hd625ebyz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yuh4s2bik"/><path class="e9v5zbcdq"/><path class="hd625ebyz"/></g>`,
		"fallback": "fmicon:receive-square-bulk",
	});
}

export default Component;
