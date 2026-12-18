import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hpkn-4bea.css';
import '../../css/d/d8hdpu21p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hpkn-4bea"/><path class="d8hdpu21p"/></g>`,
		"fallback": "nodo:power-pylon",
	});
}

export default Component;
