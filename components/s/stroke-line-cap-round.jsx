import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v432c8b-c.css';
import '../../css/h/hm0k6vjes.css';
import '../../css/d/d8-_t6b7j.css';
import '../../css/d/dmf-ucc8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v432c8b-c"/><path class="hm0k6vjes"/><path class="d8-_t6b7j"/><path class="dmf-ucc8f"/></g>`,
		"fallback": "kineticons:stroke-line-cap-round",
	});
}

export default Component;
