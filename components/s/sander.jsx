import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l9dq7nbef.css';
import '../../css/j/jjppvfuey.css';
import '../../css/o/ovhnv2a6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="l9dq7nbef"/><path class="jjppvfuey"/><path class="ovhnv2a6l"/></g>`,
		"fallback": "nodo:sander",
	});
}

export default Component;
