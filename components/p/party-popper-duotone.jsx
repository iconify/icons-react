import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/ygjnsho_t.css';
import '../../css/r/rwj3mi9qm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ygjnsho_t"/><path class="rwj3mi9qm"/></g>`,
		"fallback": "lucide-extended:party-popper-duotone",
	});
}

export default Component;
