import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n83e66buy.css';
import '../../css/u/ul8wf14gg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n83e66buy"/><path class="ul8wf14gg"/></g>`,
		"fallback": "kineticons:cloud-filled",
	});
}

export default Component;
