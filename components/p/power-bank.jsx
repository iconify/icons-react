import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/issidgbdg.css';
import '../../css/r/rx1m89b4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="issidgbdg"/><path class="rx1m89b4a"/><line x1="10" x2="14" y1="18" y2="18"/></g>`,
		"fallback": "nodo:power-bank",
	});
}

export default Component;
