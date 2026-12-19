import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o9r8htrgf.css';
import '../../css/s/sabx44big.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o9r8htrgf"/><path class="sabx44big"/></g>`,
		"fallback": "fmicon:bookmark-2-bold",
	});
}

export default Component;
