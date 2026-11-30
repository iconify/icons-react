import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hui0r2bwm.css';
import '../../css/p/py87emqqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hui0r2bwm"/><path class="py87emqqr"/><path class="hui0r2bwm"/></g>`,
		"fallback": "kineticons:window-restore-duotone",
	});
}

export default Component;
