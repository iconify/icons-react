import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qjaq69b-n.css';
import '../../css/o/oosk63j6m.css';
import '../../css/r/rsz0qg1fl.css';
import '../../css/k/k52xhpb8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qjaq69b-n"/><path class="oosk63j6m"/><path class="rsz0qg1fl"/><path class="k52xhpb8g"/></g>`,
		"fallback": "kineticons:home-duotone",
	});
}

export default Component;
