import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g18a2mbmd.css';
import '../../css/j/jak4b-b5c.css';
import '../../css/u/ui_k-7b0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g18a2mbmd"/><path class="jak4b-b5c wm-a"/><path class="ui_k-7b0d"/></g>`,
		"fallback": "withicons:lamp-floor-duo",
	});
}

export default Component;
