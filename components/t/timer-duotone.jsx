import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/piuju_m8o.css';
import '../../css/d/danfipb2t.css';
import '../../css/s/s6_doov1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="piuju_m8o"/><path class="danfipb2t"/><path class="s6_doov1j"/><path class="piuju_m8o"/></g>`,
		"fallback": "kineticons:timer-duotone",
	});
}

export default Component;
