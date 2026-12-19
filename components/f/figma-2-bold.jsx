import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wvhoo6b2z.css';
import '../../css/l/lkqlglb4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wvhoo6b2z"/><path class="lkqlglb4a"/></g>`,
		"fallback": "fmicon:figma-2-bold",
	});
}

export default Component;
