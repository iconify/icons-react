import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ri3jxbbsx.css';
import '../../css/e/el71g1bcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ri3jxbbsx"/><path class="el71g1bcd"/></g>`,
		"fallback": "fmicon:strongbox-bold",
	});
}

export default Component;
