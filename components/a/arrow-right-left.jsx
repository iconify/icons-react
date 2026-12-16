import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xgq2x9rkj.css';
import '../../css/p/p7b54xbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="xgq2x9rkj"/><path class="p7b54xbia"/></g>`,
		"fallback": "withicons-retro:arrow-right-left",
	});
}

export default Component;
