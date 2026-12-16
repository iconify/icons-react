import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o1n1x0bov.css';
import '../../css/e/e_twje2zk.css';
import '../../css/l/lg-8n1num.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o1n1x0bov wm-a"/><path class="e_twje2zk wm-a"/><path class="lg-8n1num"/></g>`,
		"fallback": "withicons:panel-left-duo",
	});
}

export default Component;
