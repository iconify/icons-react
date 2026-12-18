import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/roiii4kdt.css';
import '../../css/e/eo0lw0b3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="roiii4kdt"/><circle class="eo0lw0b3d"/></g>`,
		"fallback": "nodo:sword",
	});
}

export default Component;
