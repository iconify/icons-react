import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cae1-6olr.css';
import '../../css/p/psve4ubpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cae1-6olr"/><path class="psve4ubpm"/></g>`,
		"fallback": "nodo:crop",
	});
}

export default Component;
