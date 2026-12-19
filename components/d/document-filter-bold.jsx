import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pwwd56-nn.css';
import '../../css/s/s7v0wgbtg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pwwd56-nn"/><path class="s7v0wgbtg"/></g>`,
		"fallback": "fmicon:document-filter-bold",
	});
}

export default Component;
