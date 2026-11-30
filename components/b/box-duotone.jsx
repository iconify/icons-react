import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ueukte7_g.css';
import '../../css/f/ftlzcs6gu.css';
import '../../css/q/qswgoe75v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ueukte7_g"/><path class="ueukte7_g"/><path class="ftlzcs6gu"/><path class="qswgoe75v"/></g>`,
		"fallback": "kineticons:box-duotone",
	});
}

export default Component;
