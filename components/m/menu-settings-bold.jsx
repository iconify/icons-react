import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sonflqngx.css';
import '../../css/o/oy2zm9b1p.css';
import '../../css/r/r6mj2yb9j.css';
import '../../css/x/x63lstr1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sonflqngx"/><path class="oy2zm9b1p"/><path class="r6mj2yb9j"/><path class="x63lstr1r"/></g>`,
		"fallback": "fmicon:menu-settings-bold",
	});
}

export default Component;
