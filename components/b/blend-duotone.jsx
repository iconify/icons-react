import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pg48ylb9x.css';
import '../../css/i/i13zg6b-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pg48ylb9x"/><path class="i13zg6b-d"/><path class="pg48ylb9x"/><path class="i13zg6b-d"/></g>`,
		"fallback": "kineticons:blend-duotone",
	});
}

export default Component;
