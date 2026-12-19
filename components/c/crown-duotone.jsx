import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vk6dkdr-p.css';
import '../../css/k/kgeqobxfr.css';
import '../../css/o/oj7lpde-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vk6dkdr-p"/><path class="kgeqobxfr"/></g><path class="oj7lpde-p"/></g>`,
		"fallback": "fmicon:crown-duotone",
	});
}

export default Component;
