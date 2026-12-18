import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m2femvbve.css';
import '../../css/m/mzj7qactl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m2femvbve"/><path class="mzj7qactl"/></g>`,
		"fallback": "nodo:parking-brake",
	});
}

export default Component;
