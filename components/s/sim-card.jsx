import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qd4d3ab9b.css';
import '../../css/a/a3qbghb_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qd4d3ab9b"/><path class="a3qbghb_m"/></g>`,
		"fallback": "kubai-line:sim-card",
	});
}

export default Component;
