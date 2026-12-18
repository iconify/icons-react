import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/reolukn5f.css';
import '../../css/t/tbv1ubc9c.css';
import '../../css/j/j1cmipagw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="reolukn5f"/><circle class="tbv1ubc9c"/><circle class="j1cmipagw"/></g>`,
		"fallback": "nodo:hospital-bed",
	});
}

export default Component;
