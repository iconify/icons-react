import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/voj3vccjs.css';
import '../../css/j/j4zfy2s7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="voj3vccjs"/><path class="j4zfy2s7o"/></g>`,
		"fallback": "lucide:football-helmet",
	});
}

export default Component;
