import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zjdi51b6h.css';
import '../../css/w/wduxg0bri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zjdi51b6h"/><path class="zjdi51b6h"/><path class="wduxg0bri"/></g>`,
		"fallback": "kineticons:heart-pulse-duotone",
	});
}

export default Component;
