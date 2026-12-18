import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/issidgbdg.css';
import '../../css/d/d33o124wz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="issidgbdg"/><path class="d33o124wz"/><line x1="10.5" x2="13.5" y1="4.75" y2="4.75"/></g>`,
		"fallback": "nodo:mobile-shop",
	});
}

export default Component;
