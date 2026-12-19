import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rz4hnef2i.css';
import '../../css/q/q0p_qza7x.css';
import '../../css/c/ch23t-b-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rz4hnef2i"/><path class="q0p_qza7x"/><path class="ch23t-b-y"/></g>`,
		"fallback": "fmicon:menu-outline",
	});
}

export default Component;
