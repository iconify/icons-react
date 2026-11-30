import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q_if-1t2b.css';
import '../../css/x/xu_r_gb1i.css';
import '../../css/n/nbqssjb9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="q_if-1t2b"/><path class="xu_r_gb1i"/><path class="nbqssjb9c"/></g>`,
		"fallback": "lucide-extended:steering-wheel-duotone",
	});
}

export default Component;
