import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u31k43wmz.css';
import '../../css/f/fcijv68ut.css';
import '../../css/m/mgm2g-o1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u31k43wmz"/><path class="fcijv68ut"/><path class="mgm2g-o1b"/></g>`,
		"fallback": "nodo:mail-forward",
	});
}

export default Component;
