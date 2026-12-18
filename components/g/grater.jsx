import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pj37gt-kp.css';
import '../../css/s/skfo0p17g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pj37gt-kp"/><path class="skfo0p17g"/></g>`,
		"fallback": "nodo:grater",
	});
}

export default Component;
