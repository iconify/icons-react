import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dlmc4mowi.css';
import '../../css/h/h1nghsb2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dlmc4mowi"/><path class="h1nghsb2o"/></g>`,
		"fallback": "nodo:relay-baton",
	});
}

export default Component;
