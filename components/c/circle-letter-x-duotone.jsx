import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/f/fcs6pabgg.css';
import '../../css/o/ojh5z2cuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="fcs6pabgg"/><path class="ojh5z2cuu"/><path class="n1xnc4fyw"/></g>`,
		"fallback": "kineticons:circle-letter-x-duotone",
	});
}

export default Component;
