import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w141n0bhn.css';
import '../../css/j/jdvjshbjs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w141n0bhn"/><rect class="jdvjshbjs"/></g>`,
		"fallback": "nodo:dental-braces",
	});
}

export default Component;
