import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zistk-b0s.css';
import '../../css/s/s09hy0b0y.css';
import '../../css/u/u6so88bqr.css';
import '../../css/t/t5z055brv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zistk-b0s"/><path class="zistk-b0s"/><path class="s09hy0b0y"/><path class="u6so88bqr"/><path class="t5z055brv"/></g>`,
		"fallback": "kineticons:message-text-duotone",
	});
}

export default Component;
