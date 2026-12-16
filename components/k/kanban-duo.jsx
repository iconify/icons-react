import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f657_9nyi.css';
import '../../css/l/lg-8n1num.css';
import '../../css/m/m-x-o-bft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f657_9nyi"/><path class="lg-8n1num"/><path class="m-x-o-bft wm-a"/></g>`,
		"fallback": "withicons:kanban-duo",
	});
}

export default Component;
