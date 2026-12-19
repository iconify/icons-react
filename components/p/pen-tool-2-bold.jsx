import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h3t6yoxwo.css';
import '../../css/d/d3fxz-wal.css';
import '../../css/x/xoqmupkfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h3t6yoxwo"/><path class="d3fxz-wal"/><path class="xoqmupkfl"/></g>`,
		"fallback": "fmicon:pen-tool-2-bold",
	});
}

export default Component;
