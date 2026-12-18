import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rs-d_y_0o.css';
import '../../css/i/idy63mbna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="rs-d_y_0o"/><path class="idy63mbna"/></g>`,
		"fallback": "nodo:antenna",
	});
}

export default Component;
