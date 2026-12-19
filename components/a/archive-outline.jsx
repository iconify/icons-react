import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d3856lbtx.css';
import '../../css/c/clmv4abzk.css';
import '../../css/d/d0tdslk7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d3856lbtx"/><path class="clmv4abzk"/><path class="d0tdslk7b"/></g>`,
		"fallback": "fmicon:archive-outline",
	});
}

export default Component;
